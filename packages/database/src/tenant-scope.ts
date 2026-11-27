import { PrismaClient } from '@prisma/client';

/**
 * Models directly owned by a Workspace (tenant-scoped via workspaceId).
 */
export const WORKSPACE_SCOPED_MODELS = new Set([
  'Site',
  'PlatformConnection',
  'CrawlAudit',
  'ContentDraft',
  'ExecutionPatch',
  'OutreachCampaign',
  'TrackedKeyword',
  'WorkspaceApiKey',
  'Webhook',
]);

/**
 * Models scoped by Organization (billing & membership isolation).
 */
export const ORG_SCOPED_MODELS = new Set([
  'Workspace',
  'OrganizationMember',
  'UsageRecord',
  'WorkspaceAuditLog',
]);

const READ_MANY_OPS = new Set(['findMany', 'findFirst', 'findFirstOrThrow', 'count', 'aggregate', 'groupBy']);
const UNIQUE_READ_OPS = new Set(['findUnique', 'findUniqueOrThrow']);
const WRITE_MANY_OPS = new Set(['updateMany', 'deleteMany']);
const UNIQUE_WRITE_OPS = new Set(['update', 'delete']);

function applyScopeFilter(args: Record<string, any>, scopeField: string, scopeValue: string) {
  return {
    ...(args || {}),
    where: {
      ...(args?.where || {}),
      [scopeField]: scopeValue,
    },
  };
}

/**
 * Prisma 6 Client Extension enforcing zero-leakage workspace isolation.
 * Blocks cross-tenant reads, updates, deletes, and auto-injects workspaceId on writes.
 */
export function withWorkspaceScope(prisma: PrismaClient, workspaceId: string) {
  if (!workspaceId) {
    throw new Error('withWorkspaceScope requires a non-empty workspaceId');
  }

  return prisma.$extends({
    name: 'workspaceScope',
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          if (!model || !WORKSPACE_SCOPED_MODELS.has(model)) {
            return query(args);
          }

          const typedArgs = (args || {}) as Record<string, any>;

          if (READ_MANY_OPS.has(operation) || WRITE_MANY_OPS.has(operation)) {
            return query(applyScopeFilter(typedArgs, 'workspaceId', workspaceId));
          }

          if (UNIQUE_READ_OPS.has(operation)) {
            const result = await query(typedArgs);
            if (result && typeof result === 'object' && 'workspaceId' in result) {
              if ((result as { workspaceId: string }).workspaceId !== workspaceId) {
                if (operation === 'findUniqueOrThrow') {
                  throw new Error(`${model} not found in active workspace`);
                }
                return null;
              }
            }
            return result;
          }

          if (UNIQUE_WRITE_OPS.has(operation)) {
            const delegate = (prisma as Record<string, any>)[
              model.charAt(0).toLowerCase() + model.slice(1)
            ];
            const existing = await delegate.findFirst({
              where: { ...(typedArgs.where || {}), workspaceId },
              select: { id: true },
            });
            if (!existing) {
              throw new Error(`${model} access denied or not found in workspace`);
            }
            return query(typedArgs);
          }

          if (operation === 'create') {
            return query({
              ...typedArgs,
              data: { ...(typedArgs.data || {}), workspaceId },
            });
          }

          if (operation === 'createMany' || operation === 'createManyAndReturn') {
            const rows = Array.isArray(typedArgs.data) ? typedArgs.data : [typedArgs.data];
            return query({
              ...typedArgs,
              data: rows.map((row: Record<string, any>) => ({ ...row, workspaceId })),
            });
          }

          if (operation === 'upsert') {
            const delegate = (prisma as Record<string, any>)[
              model.charAt(0).toLowerCase() + model.slice(1)
            ];
            const existing = await delegate.findFirst({
              where: typedArgs.where || {},
              select: { workspaceId: true },
            });
            if (existing && existing.workspaceId !== workspaceId) {
              throw new Error(`${model} upsert cross-workspace violation`);
            }
            return query({
              ...typedArgs,
              create: { ...(typedArgs.create || {}), workspaceId },
              update: { ...(typedArgs.update || {}), workspaceId },
            } as any);
          }

          return query(args);
        },
      },
    },
  });
}

/**
 * Prisma 6 Client Extension scoping organization-level resources.
 */
export function withOrganizationScope(prisma: PrismaClient, organizationId: string) {
  if (!organizationId) {
    throw new Error('withOrganizationScope requires a non-empty organizationId');
  }

  return prisma.$extends({
    name: 'organizationScope',
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          if (!model || !ORG_SCOPED_MODELS.has(model)) {
            return query(args);
          }
          const typedArgs = (args || {}) as Record<string, any>;
          if (READ_MANY_OPS.has(operation) || WRITE_MANY_OPS.has(operation)) {
            return query(applyScopeFilter(typedArgs, 'organizationId', organizationId));
          }
          if (operation === 'create') {
            return query({
              ...typedArgs,
              data: { ...(typedArgs.data || {}), organizationId },
            });
          }
          return query(args);
        },
      },
    },
  });
}

export type ScopedPrismaClient = ReturnType<typeof withWorkspaceScope>;
