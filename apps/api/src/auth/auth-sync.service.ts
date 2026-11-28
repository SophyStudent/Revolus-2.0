import { ForbiddenException, Inject, Injectable, Logger } from '@nestjs/common';
import { createClerkClient } from '@clerk/backend';
import { PrismaClient, withWorkspaceScope } from '@repo/database';
import { PRISMA_SERVICE } from '../common/database/database.module';
import { EmailService } from '../email/email.service';
import type { AuthContext } from './auth.decorators';
import { normalizeClerkRole, type RevolusRole } from './roles';

@Injectable()
export class AuthSyncService {
  private readonly logger = new Logger(AuthSyncService.name);
  private readonly clerk = process.env.CLERK_SECRET_KEY
    ? createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY })
    : null;

  constructor(
    @Inject(PRISMA_SERVICE) private readonly prisma: PrismaClient,
    private readonly emailService: EmailService
  ) {}

  async upsertUser(input: {
    clerkUserId: string;
    email: string;
    fullName?: string | null;
    sendWelcomeIfNew?: boolean;
  }) {
    const existing = await this.prisma.appUser.findUnique({
      where: { clerkUserId: input.clerkUserId },
    });

    const user = await this.prisma.appUser.upsert({
      where: { clerkUserId: input.clerkUserId },
      update: {
        email: input.email,
        fullName: input.fullName ?? existing?.fullName ?? null,
      },
      create: {
        clerkUserId: input.clerkUserId,
        email: input.email,
        fullName: input.fullName ?? null,
      },
    });

    if (!existing && input.sendWelcomeIfNew) {
      await this.emailService.sendWelcomeEmail(user.email, user.fullName);
    }
    return user;
  }

  async deleteUser(clerkUserId: string) {
    await this.prisma.appUser.deleteMany({ where: { clerkUserId } });
  }

  async upsertOrganization(input: { clerkOrgId: string; name: string }) {
    const org = await this.prisma.organization.upsert({
      where: { clerkOrgId: input.clerkOrgId },
      update: { name: input.name },
      create: {
        clerkOrgId: input.clerkOrgId,
        name: input.name,
        planTier: 'STARTER',
        subscriptionStatus: 'TRIALING',
      },
    });

    const workspaceCount = await this.prisma.workspace.count({
      where: { organizationId: org.id },
    });
    if (workspaceCount === 0) {
      await this.prisma.workspace.create({
        data: {
          organizationId: org.id,
          name: `${org.name} Workspace`,
        },
      });
    }
    return org;
  }

  async deleteOrganization(clerkOrgId: string) {
    await this.prisma.organization.deleteMany({ where: { clerkOrgId } });
  }

  async upsertMembership(input: {
    clerkOrgId: string;
    clerkUserId: string;
    role: string;
    emailFallback?: string;
    orgNameFallback?: string;
  }) {
    let user = await this.prisma.appUser.findUnique({
      where: { clerkUserId: input.clerkUserId },
    });
    if (!user) {
      const clerkUser = this.clerk
        ? await this.clerk.users.getUser(input.clerkUserId).catch(() => null)
        : null;
      const email =
        clerkUser?.emailAddresses?.[0]?.emailAddress ||
        input.emailFallback ||
        `${input.clerkUserId}@clerk.local`;
      const fullName = clerkUser
        ? [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(' ') || null
        : null;
      user = await this.upsertUser({
        clerkUserId: input.clerkUserId,
        email,
        fullName,
        sendWelcomeIfNew: false,
      });
    }

    let org = await this.prisma.organization.findUnique({
      where: { clerkOrgId: input.clerkOrgId },
    });
    if (!org) {
      org = await this.upsertOrganization({
        clerkOrgId: input.clerkOrgId,
        name: input.orgNameFallback || 'Default Organization',
      });
    }

    const normalizedRole = normalizeClerkRole(input.role);
    const existing = await this.prisma.organizationMember.findFirst({
      where: {
        organizationId: org.id,
        userId: user.id,
        workspaceId: null,
      },
    });

    if (existing) {
      return this.prisma.organizationMember.update({
        where: { id: existing.id },
        data: { role: normalizedRole },
      });
    }

    return this.prisma.organizationMember.create({
      data: {
        organizationId: org.id,
        userId: user.id,
        workspaceId: null,
        role: normalizedRole,
      },
    });
  }

  async deleteMembership(clerkOrgId: string, clerkUserId: string) {
    const [org, user] = await Promise.all([
      this.prisma.organization.findUnique({ where: { clerkOrgId } }),
      this.prisma.appUser.findUnique({ where: { clerkUserId } }),
    ]);
    if (!org || !user) return;
    await this.prisma.organizationMember.deleteMany({
      where: { organizationId: org.id, userId: user.id },
    });
  }

  /**
   * Resolves verified JWT claims into a tenant-isolated AuthContext with ScopedPrismaClient.
   * Rejects cross-organization workspace header spoofing.
   */
  async resolveAuthContext(params: {
    clerkUserId: string;
    clerkOrgId?: string | null;
    clerkOrgRole?: string | null;
    requestedWorkspaceId?: string | null;
  }): Promise<AuthContext> {
    let user = await this.prisma.appUser.findUnique({
      where: { clerkUserId: params.clerkUserId },
    });

    if (!user) {
      const clerkUser = this.clerk
        ? await this.clerk.users.getUser(params.clerkUserId).catch(() => null)
        : null;
      const email =
        clerkUser?.emailAddresses?.[0]?.emailAddress || `${params.clerkUserId}@clerk.local`;
      const fullName = clerkUser
        ? [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(' ') || null
        : null;
      user = await this.upsertUser({
        clerkUserId: params.clerkUserId,
        email,
        fullName,
        sendWelcomeIfNew: true,
      });
    }

    const effectiveClerkOrgId = params.clerkOrgId || `personal_${params.clerkUserId}`;
    let org = await this.prisma.organization.findUnique({
      where: { clerkOrgId: effectiveClerkOrgId },
    });

    if (!org) {
      const clerkOrg =
        params.clerkOrgId && this.clerk
          ? await this.clerk.organizations.getOrganization({ organizationId: params.clerkOrgId }).catch(() => null)
          : null;
      org = await this.upsertOrganization({
        clerkOrgId: effectiveClerkOrgId,
        name: clerkOrg?.name || (user.fullName ? `${user.fullName}'s Org` : 'My Workspace'),
      });
    }

    let membership = await this.prisma.organizationMember.findFirst({
      where: { organizationId: org.id, userId: user.id },
      orderBy: { workspaceId: 'asc' },
    });

    if (!membership) {
      const role: RevolusRole = params.clerkOrgId
        ? normalizeClerkRole(params.clerkOrgRole)
        : 'AGENCY_ADMIN';
      membership = await this.prisma.organizationMember.create({
        data: {
          organizationId: org.id,
          userId: user.id,
          workspaceId: null,
          role,
        },
      });
    }

    let workspace = params.requestedWorkspaceId
      ? await this.prisma.workspace.findFirst({
          where: { id: params.requestedWorkspaceId, organizationId: org.id },
        })
      : await this.prisma.workspace.findFirst({
          where: { organizationId: org.id },
          orderBy: { createdAt: 'asc' },
        });

    if (params.requestedWorkspaceId && !workspace) {
      throw new ForbiddenException('Workspace does not belong to active organization');
    }

    if (!workspace) {
      workspace = await this.prisma.workspace.create({
        data: { organizationId: org.id, name: `${org.name} Workspace` },
      });
    }

    const role = (membership.role as RevolusRole) || 'CLIENT_VIEWER';

    return {
      clerkUserId: user.clerkUserId,
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      clerkOrgId: org.clerkOrgId,
      organizationId: org.id,
      organizationName: org.name,
      planTier: org.planTier,
      workspaceId: workspace.id,
      workspaceName: workspace.name,
      role,
      scopedPrisma: withWorkspaceScope(this.prisma, workspace.id),
    };
  }
}
