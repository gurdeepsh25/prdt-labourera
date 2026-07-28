/**
 * Time utilities (ISO-8601 helpers).
 *
 * Kept dependency-free so the same code can run on server, web, and React Native.
 */

export function nowIso(): string {
  return new Date().toISOString();
}
