import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { PrismaClient } from '@repo/database';
import { AuthContext, CurrentAuth, Roles } from '../auth/auth.decorators';
import { WRITE_ROLES } from '../auth/roles';
import { PRISMA_SERVICE } from '../common/database/database.module';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import { normalizeDomainInput, validatePublicUrl } from '../common/security/ssrf.util';
import { onboardingSchema } from '../intelligence/intelligence.schemas';
import { IntelligenceService } from '../intelligence/intelligence.service';

@Controller('api/v1/workspaces')
export class WorkspaceController {
  constructor(
    @Inject(PRISMA_SERVICE) private readonly prisma: PrismaClient,
    private readonly intelligence: IntelligenceService
  ) {}

  @Get()
  async listWorkspaces(@CurrentAuth() auth: AuthContext): Promise<{ success: boolean; data: any }> {
    const workspaces = await this.prisma.workspace.findMany({
      where: { organizationId: auth.organizationId },
      include: { sites: true },
      orderBy: { createdAt: 'asc' },
    });

    return {
      success: true,
      data: {
        activeWorkspaceId: auth.workspaceId,
        workspaces,
      },
    };
  }

  @Post('onboarding')
  @Roles(...WRITE_ROLES)
  async completeOnboarding(
    @CurrentAuth() auth: AuthContext,
    @Body(new ZodValidationPipe(onboardingSchema)) body: any
  ): Promise<{ success: boolean; data: any }> {
    const cleanDomain = normalizeDomainInput(body.domain);
    await validatePublicUrl(cleanDomain);

    const workspace = await this.prisma.workspace.update({
      where: { id: auth.workspaceId },
      data: {
        name: body.workspaceName,
        customDomain: cleanDomain,
        isLocalBusiness: body.isLocalBusiness,
      },
    });

    let site = await auth.scopedPrisma.site.findFirst({
      where: { domain: cleanDomain },
    });

    if (!site) {
      site = await auth.scopedPrisma.site.create({
        data: {
          workspaceId: auth.workspaceId,
          domain: cleanDomain,
          cmsType: body.cmsType,
          isLocalBusiness: body.isLocalBusiness,
        },
      });
    } else {
      site = await auth.scopedPrisma.site.update({
        where: { id: site.id },
        data: {
          cmsType: body.cmsType,
          isLocalBusiness: body.isLocalBusiness,
        },
      });
    }

    const prefetch = await this.intelligence
      .enqueueBackgroundRefresh(auth, cleanDomain)
      .catch(() => null);

    return {
      success: true,
      data: { workspace, site, prefetch },
    };
  }
}
