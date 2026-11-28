export const V2_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3005';

export interface FreeAuditResult {
  url: string;
  hostname: string;
  statusCode: number;
  healthScore: number;
  latencyMs: number;
  checksPassed: number;
  totalChecks: number;
  findings: Array<{ severity: 'P0' | 'P1' | 'P2'; title: string; detail: string }>;
  teaserFix: {
    target: string;
    beforeHtml: string;
    afterFix: string;
  };
}

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const payload = await res.json().catch(() => null);
  if (!res.ok) {
    const detail = payload?.detail || payload?.message || `Request failed (${res.status})`;
    throw new Error(detail);
  }
  return (payload?.data !== undefined ? payload.data : payload) as T;
}

export async function runFreeAudit(url: string): Promise<FreeAuditResult> {
  const res = await fetch(`${V2_API_URL}/api/v1/public/free-audit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  return parseJsonOrThrow<FreeAuditResult>(res);
}

export async function unlockFreeAudit(
  url: string,
  email: string
): Promise<{ unlockedFor: string; audit: FreeAuditResult }> {
  const res = await fetch(`${V2_API_URL}/api/v1/public/free-audit/unlock`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url, email }),
  });
  return parseJsonOrThrow(res);
}

export async function apiFetchV2<T>(
  path: string,
  token: string | null,
  options: {
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
    body?: unknown;
    workspaceId?: string | null;
  } = {}
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (options.workspaceId) headers['x-workspace-id'] = options.workspaceId;

  const res = await fetch(`${V2_API_URL}${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: 'no-store',
  });
  return parseJsonOrThrow<T>(res);
}
