export function normalizeUrlInput(raw: string): string {
  const input = (raw || "").trim();
  if (!input) return input;

  // If a scheme exists, keep as-is.
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(input)) return input;

  // Support scheme-relative URLs.
  if (input.startsWith("//")) return `https:${input}`;

  // Default to https for bare domains / www / domains with path.
  return `https://${input}`;
}
