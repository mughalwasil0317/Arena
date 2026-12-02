type EnvKey = 'VITE_API_BASE_URL' | 'VITE_APP_NAME' | 'VITE_ENABLE_DEVTOOLS';

function readEnv(key: EnvKey): string {
  const value = import.meta.env[key];
  return typeof value === 'string' ? value.trim() : '';
}

function resolveApiBaseUrl(): string {
  const configured = readEnv('VITE_API_BASE_URL');
  if (configured) return configured;

  // Landing site can boot without a backend; relative /api is a safe prod default.
  return import.meta.env.PROD ? '/api' : 'http://localhost:3000/api';
}

function assertSafeApiBaseUrl(url: string): void {
  if (!import.meta.env.PROD) return;
  if (url.startsWith('/') || url.startsWith('https://')) return;
  if (url.startsWith('http://')) {
    throw new Error('VITE_API_BASE_URL must use HTTPS (or a relative /api path) in production.');
  }
}

const apiBaseUrl = resolveApiBaseUrl();
assertSafeApiBaseUrl(apiBaseUrl);

export const env = {
  appName: readEnv('VITE_APP_NAME') || 'Arena 51',
  apiBaseUrl,
  enableDevtools: readEnv('VITE_ENABLE_DEVTOOLS') === 'true' && !import.meta.env.PROD,
  isProd: import.meta.env.PROD,
  isDev: import.meta.env.DEV,
} as const;
