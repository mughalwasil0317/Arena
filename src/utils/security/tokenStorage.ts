import { STORAGE_KEYS } from '@/constants';

/**
 * Prefer httpOnly Secure cookies from the API in production.
 * This in-memory + sessionStorage fallback avoids long-lived localStorage tokens.
 */
let memoryAccessToken: string | null = null;

function canUseSessionStorage(): boolean {
  try {
    return typeof window !== 'undefined' && !!window.sessionStorage;
  } catch {
    return false;
  }
}

export const tokenStorage = {
  getAccessToken(): string | null {
    if (memoryAccessToken) return memoryAccessToken;
    if (!canUseSessionStorage()) return null;
    return sessionStorage.getItem(STORAGE_KEYS.accessToken);
  },

  setAccessToken(token: string | null): void {
    memoryAccessToken = token;
    if (!canUseSessionStorage()) return;
    if (!token) {
      sessionStorage.removeItem(STORAGE_KEYS.accessToken);
      return;
    }
    sessionStorage.setItem(STORAGE_KEYS.accessToken, token);
  },

  clear(): void {
    memoryAccessToken = null;
    if (!canUseSessionStorage()) return;
    sessionStorage.removeItem(STORAGE_KEYS.accessToken);
    sessionStorage.removeItem(STORAGE_KEYS.refreshToken);
  },
};
