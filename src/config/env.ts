type EnvKey = 'VITE_API_BASE_URL' | 'VITE_APP_NAME' | 'VITE_ENABLE_DEVTOOLS';

const DEFAULT_API_BASE_URL = '/api';

function readEnv(key: EnvKey): string {
  const value = import.meta.env[key];
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Resolves the API base URL without ever throwing. A missing or insecure value
 * must not crash the whole app at startup (that renders a blank screen) —
 * only API-backed features should be affected.
 */
function resolveApiBaseUrl(): string {
  const url = readEnv('VITE_API_BASE_URL');

  if (!url) {
    console.warn(
      `VITE_API_BASE_URL is not set; falling back to "${DEFAULT_API_BASE_URL}". API-backed features may not work.`,
    );
    return DEFAULT_API_BASE_URL;
  }

  if (import.meta.env.PROD && /^http:\/\//i.test(url)) {
    console.warn('VITE_API_BASE_URL should use HTTPS in production.');
  }

  return url;
}

export const env = {
  appName: readEnv('VITE_APP_NAME') || 'Arena 51',
  apiBaseUrl: resolveApiBaseUrl(),
  enableDevtools: readEnv('VITE_ENABLE_DEVTOOLS') === 'true' && !import.meta.env.PROD,
  isProd: import.meta.env.PROD,
  isDev: import.meta.env.DEV,
} as const;
