const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SAFE_URL_RE = /^https:\/\/[^\s]+$/i;
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;

export function stripControlChars(value: string): string {
  return value.replace(CONTROL_CHARS_RE, '');
}

export function isValidEmail(email: string): boolean {
  const normalized = stripControlChars(email).trim().toLowerCase();
  return normalized.length <= 254 && EMAIL_RE.test(normalized);
}

export function isSafeHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && SAFE_URL_RE.test(url);
  } catch {
    return false;
  }
}

export function clampString(value: string, maxLength: number): string {
  const cleaned = stripControlChars(value).trim();
  return cleaned.slice(0, Math.max(0, maxLength));
}

export function isStrongPassword(password: string): boolean {
  if (password.length < 12 || password.length > 128) return false;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  return hasUpper && hasLower && hasNumber && hasSymbol;
}
