export type RevolusRole =
  | 'SUPER_ADMIN'
  | 'AGENCY_ADMIN'
  | 'SEO_LEAD'
  | 'DEVELOPER'
  | 'CLIENT_VIEWER';

export const WRITE_ROLES: RevolusRole[] = [
  'SUPER_ADMIN',
  'AGENCY_ADMIN',
  'SEO_LEAD',
  'DEVELOPER',
];

export const ADMIN_ROLES: RevolusRole[] = ['SUPER_ADMIN', 'AGENCY_ADMIN'];

/**
 * Normalizes Clerk organization role strings (e.g. "org:admin", "org:seo_lead")
 * into Revolus 2.0 canonical RBAC roles, defaulting safely to CLIENT_VIEWER.
 */
export function normalizeClerkRole(clerkRole?: string | null): RevolusRole {
  const clean = (clerkRole || '').toLowerCase().replace(/^org:/, '').trim();
  switch (clean) {
    case 'super_admin':
      return 'SUPER_ADMIN';
    case 'admin':
    case 'agency_admin':
      return 'AGENCY_ADMIN';
    case 'seo_lead':
      return 'SEO_LEAD';
    case 'developer':
      return 'DEVELOPER';
    case 'client_viewer':
    case 'member':
    default:
      return 'CLIENT_VIEWER';
  }
}
