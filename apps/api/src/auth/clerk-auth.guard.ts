import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { verifyToken } from '@clerk/backend';
import { IS_PUBLIC_KEY, ROLES_KEY } from './auth.decorators';
import { AuthSyncService } from './auth-sync.service';
import type { RevolusRole } from './roles';

@Injectable()
export class ClerkAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly authSync: AuthSyncService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest();
    const authHeader: string | undefined =
      request.headers?.authorization || request.headers?.Authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing or malformed Bearer token');
    }

    const token = authHeader.slice(7).trim();
    const secretKey = process.env.CLERK_SECRET_KEY;
    if (!secretKey) {
      throw new UnauthorizedException('Clerk authentication is not configured');
    }

    let claims: Record<string, any>;
    try {
      claims = await verifyToken(token, { secretKey });
    } catch {
      throw new UnauthorizedException('Invalid or expired authentication token');
    }

    if (!claims?.sub) {
      throw new UnauthorizedException('Token missing subject claim');
    }

    const requestedWorkspaceId =
      (request.headers?.['x-workspace-id'] as string | undefined) || null;

    const authContext = await this.authSync.resolveAuthContext({
      clerkUserId: claims.sub,
      clerkOrgId: (claims.org_id as string | undefined) || null,
      clerkOrgRole: (claims.org_role as string | undefined) || null,
      requestedWorkspaceId,
    });

    request.auth = authContext;

    const requiredRoles = this.reflector.getAllAndOverride<RevolusRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (requiredRoles && requiredRoles.length > 0 && !requiredRoles.includes(authContext.role)) {
      throw new ForbiddenException(
        `Role ${authContext.role} does not have permission for this action`
      );
    }

    return true;
  }
}
