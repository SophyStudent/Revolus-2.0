import { BadRequestException } from '@nestjs/common';
import { promises as dns } from 'dns';
import { isIP } from 'net';

/**
 * Checks whether an IPv4 address falls inside private, loopback, link-local, CGNAT, or reserved ranges.
 */
export function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8 (RFC 1918)
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 (CGNAT)
  if (a === 127) return true; // 127.0.0.0/8 (Loopback)
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 (Link-local / AWS metadata 169.254.169.254)
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12 (RFC 1918)
  if (a === 192 && b === 0 && parts[2] === 0) return true; // 192.0.0.0/24
  if (a === 192 && b === 168) return true; // 192.168.0.0/16 (RFC 1918)
  if (a === 198 && (b === 18 || b === 19)) return true; // 198.18.0.0/15 benchmark
  if (a >= 224) return true; // Multicast & reserved
  return false;
}

/**
 * Checks whether an IPv6 address (including IPv4-mapped ::ffff:x.x.x.x) is loopback, unique-local, or link-local.
 */
export function isPrivateOrReservedIpv6(ip: string): boolean {
  const clean = ip.toLowerCase().split('%')[0];
  if (clean === '::' || clean === '::1' || clean === '0:0:0:0:0:0:0:1') return true;

  if (clean.startsWith('::ffff:')) {
    const mapped = clean.slice(7);
    if (isIP(mapped) === 4) return isPrivateOrReservedIpv4(mapped);
    const hexParts = mapped.split(':');
    if (hexParts.length === 2 && hexParts.every((p) => /^[0-9a-f]{1,4}$/i.test(p))) {
      const hi = parseInt(hexParts[0], 16);
      const lo = parseInt(hexParts[1], 16);
      const ipv4 = `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`;
      return isPrivateOrReservedIpv4(ipv4);
    }
    return true;
  }

  // Unique local fc00::/7 (fc.. or fd..)
  if (clean.startsWith('fc') || clean.startsWith('fd')) return true;
  // Link-local fe80::/10 (fe80..febf)
  if (/^fe[89ab][0-9a-f]/i.test(clean)) return true;
  // Multicast ff00::/8
  if (clean.startsWith('ff')) return true;

  return false;
}

export function isBlockedIp(ip: string): boolean {
  const version = isIP(ip);
  if (version === 4) return isPrivateOrReservedIpv4(ip);
  if (version === 6) return isPrivateOrReservedIpv6(ip);
  return true;
}

export interface SafeUrlResult {
  url: URL;
  hostname: string;
  resolvedIps: string[];
}

async function defaultDnsLookup(hostname: string): Promise<Array<{ address: string; family: number }>> {
  try {
    const records = await dns.lookup(hostname, { all: true });
    if (records.length > 0) return records;
  } catch {
    // Fall through to explicit public DNS resolver if OS getaddrinfo has a transient timeout
  }

  const resolver = new dns.Resolver();
  resolver.setServers(['1.1.1.1', '8.8.8.8']);
  const [v4, v6] = await Promise.all([
    resolver.resolve4(hostname).catch(() => [] as string[]),
    resolver.resolve6(hostname).catch(() => [] as string[]),
  ]);

  const combined = [
    ...v4.map((address) => ({ address, family: 4 })),
    ...v6.map((address) => ({ address, family: 6 })),
  ];
  if (combined.length === 0) {
    throw new Error(`DNS lookup failed for ${hostname}`);
  }
  return combined;
}

/**
 * Validates URL syntax (http/https only) and resolves DNS to block private/internal IPs (post-DNS SSRF protection).
 */
export async function validatePublicUrl(
  rawInput: string,
  lookupFn: (hostname: string) => Promise<Array<{ address: string; family: number }>> = defaultDnsLookup
): Promise<SafeUrlResult> {
  const trimmed = rawInput.trim();
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(withScheme);
  } catch {
    throw new BadRequestException('Invalid URL format');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new BadRequestException('Only http and https URLs are permitted');
  }
  if (parsed.username || parsed.password) {
    throw new BadRequestException('URLs with embedded credentials are not permitted');
  }

  const hostname = parsed.hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (
    !hostname ||
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal')
  ) {
    throw new BadRequestException('Blocked internal or local hostname (SSRF protection)');
  }

  if (isIP(hostname)) {
    if (isBlockedIp(hostname)) {
      throw new BadRequestException('Blocked private, loopback, or metadata IP address (SSRF protection)');
    }
    return { url: parsed, hostname, resolvedIps: [hostname] };
  }

  let records: Array<{ address: string; family: number }>;
  try {
    records = await lookupFn(hostname);
  } catch {
    throw new BadRequestException(`Unable to resolve public DNS for host: ${hostname}`);
  }

  if (!records || records.length === 0) {
    throw new BadRequestException(`No DNS records found for host: ${hostname}`);
  }

  for (const record of records) {
    if (isBlockedIp(record.address)) {
      throw new BadRequestException(
        `DNS resolution for ${hostname} pointed to blocked private/internal IP (SSRF protection)`
      );
    }
  }

  return {
    url: parsed,
    hostname,
    resolvedIps: records.map((r) => r.address),
  };
}

export function normalizeDomainInput(input: string): string {
  const cleaned = input.trim().toLowerCase().replace(/^https?:\/\//, '').split('/')[0].split(':')[0];
  if (!cleaned || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(cleaned)) {
    throw new BadRequestException(`Invalid domain name: ${input}`);
  }
  return cleaned;
}
