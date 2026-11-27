import test from 'node:test';
import assert from 'node:assert/strict';
import { withWorkspaceScope, WORKSPACE_SCOPED_MODELS } from '../dist/index.js';

function createMockPrisma() {
  const calls = [];
  const fakeExtended = { __calls: calls };
  return {
    calls,
    $extends(ext) {
      const handler = ext.query.$allModels.$allOperations;
      return {
        runOperation: async (model, operation, args) =>
          handler({
            model,
            operation,
            args,
            query: async (nextArgs) => {
              calls.push({ model, operation, nextArgs });
              return nextArgs;
            },
          }),
      };
    },
    site: {
      findFirst: async ({ where }) => (where.id === 'site-ws1' && where.workspaceId === 'ws-1' ? { id: 'site-ws1' } : null),
    },
  };
}

test('withWorkspaceScope requires non-empty workspaceId', () => {
  const mock = createMockPrisma();
  assert.throws(() => withWorkspaceScope(mock, ''), /non-empty workspaceId/);
});

test('withWorkspaceScope injects workspaceId into findMany and create', async () => {
  const mock = createMockPrisma();
  const scoped = withWorkspaceScope(mock, 'ws-1');

  await scoped.runOperation('Site', 'findMany', { where: { domain: 'example.com' } });
  await scoped.runOperation('TrackedKeyword', 'create', { data: { keyword: 'seo audit', siteId: 's1' } });

  assert.equal(mock.calls[0].nextArgs.where.workspaceId, 'ws-1');
  assert.equal(mock.calls[0].nextArgs.where.domain, 'example.com');
  assert.equal(mock.calls[1].nextArgs.data.workspaceId, 'ws-1');
  assert.equal(mock.calls[1].nextArgs.data.keyword, 'seo audit');
});

test('withWorkspaceScope blocks cross-workspace unique update', async () => {
  const mock = createMockPrisma();
  const scoped = withWorkspaceScope(mock, 'ws-2');

  await assert.rejects(
    () => scoped.runOperation('Site', 'update', { where: { id: 'site-ws1' }, data: { domain: 'hacked.com' } }),
    /access denied/
  );
  assert.equal(WORKSPACE_SCOPED_MODELS.has('Site'), true);
});
