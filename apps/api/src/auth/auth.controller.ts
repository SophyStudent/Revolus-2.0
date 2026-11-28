import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { z } from 'zod';
import { PrismaClient } from '@repo/database';
import { PRISMA_SERVICE } from '../common/database/database.module';
import { EmailService } from '../email/email.service';
import { AuthContext, CurrentAuth, Roles } from './auth.decorators';
import { ADMIN_ROLES, WRITE_ROLES } from './roles';

const inviteSchema = z.object({
  email: z.string().email(),
  role: z.enum(['AGENCY_ADMIN', 'SEO_LEAD', 'DEVELOPER', 'CLIENT_VIEWER']).default('SEO_LEAD'),
});

@Controller('api/v1/auth')
export class AuthController {
  constructor(
    @Inject(PRISMA_SERVICE) private readonly prisma: PrismaClient,
    private readonly emailService: EmailService
  ) {}

  @Get('me')
  async getMe(@CurrentAuth() auth: AuthContext) {
    const workspaces = await this.prisma.workspace.findMany({
      where: { organizationId: auth.organizationId },
      select: { id: true, name: true, customDomain: true, isLocalBusiness: true },
      orderBy: { createdAt: 'asc' },
    });

    return {
      success: true,
      data: {
        user: {
          id: auth.userId,
          clerkUserId: auth.clerkUserId,
          email: auth.email,
          fullName: auth.fullName,
        },
        organization: {
          id: auth.organizationId,
          clerkOrgId: auth.clerkOrgId,
          name: auth.organizationName,
          planTier: auth.planTier,
        },
        workspace: {
          id: auth.workspaceId,
          name: auth.workspaceName,
        },
        workspaces,
        role: auth.role,
      },
    };
  }

  @Post('invite')
  @Roles(...ADMIN_ROLES)
  async inviteMember(@CurrentAuth() auth: AuthContext, @Body() body: unknown) {
    const parsed = inviteSchema.parse(body);
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const inviteUrl = `${appUrl}/sign-up?redirect_url=/studios`;

    const emailResult = await this.emailService.sendWorkspaceInviteEmail(
      parsed.email,
      auth.fullName || auth.email,
      auth.workspaceName,
      parsed.role,
      inviteUrl
    );

    await this.prisma.workspaceAuditLog.create({
      data: {
        organizationId: auth.organizationId,
        workspaceId: auth.workspaceId,
        actorUserId: auth.userId,
        action: 'team.invite_sent',
        resourceType: 'organization_member',
        resourceId: parsed.email,
        afterState: { email: parsed.email, role: parsed.role, emailSent: emailResult.sent },
      },
    });

    return { success: true, data: { invitedEmail: parsed.email, role: parsed.role, ...emailResult } };
  }

  @Post('rbac-write-check')
  @Roles(...WRITE_ROLES)
  async verifyWriteAccess(@CurrentAuth() auth: AuthContext) {
    return { success: true, data: { role: auth.role, canWrite: true } };
  }
}
