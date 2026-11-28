import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';
import type { ScopedPrismaClient } from '@repo/database';
import type { RevolusRole } from './roles';

export const IS_PUBLIC_KEY = 'isPublic';
export const ROLES_KEY = 'roles';

export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
export const Roles = (...roles: RevolusRole[]) => SetMetadata(ROLES_KEY, roles);

export interface AuthContext {
  clerkUserId: string;
  userId: string;
  email: string;
  fullName: string | null;
  clerkOrgId: string;
  organizationId: string;
  organizationName: string;
  planTier: string;
  workspaceId: string;
  workspaceName: string;
  role: RevolusRole;
  scopedPrisma: ScopedPrismaClient;
}

export const CurrentAuth = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthContext => {
    const request = ctx.switchToHttp().getRequest();
    return request.auth;
  }
);
