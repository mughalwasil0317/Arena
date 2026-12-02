const CSRF_HEADER = 'X-CSRF-Token';
const CSRF_COOKIE = 'arena_csrf';

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));
  if (!match) return null;
  return decodeURIComponent(match.slice(name.length + 1));
}

export function getCsrfToken(): string | null {
  return readCookie(CSRF_COOKIE);
}

export function applyCsrfHeader(
  headers: Record<string, string>,
): Record<string, string> {
  const token = getCsrfToken();
  if (!token) return headers;
  return { ...headers, [CSRF_HEADER]: token };
}

export { CSRF_HEADER, CSRF_COOKIE };
