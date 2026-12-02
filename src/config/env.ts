const REQUIRED_ENV_KEYS = ['VITE_API_BASE_URL'] as const;

function readEnv(key: (typeof REQUIRED_ENV_KEYS)[number] | 'VITE_APP_NAME' | 'VITE_ENABLE_DEVTOOLS'): string {
  const value = import.meta.env[key];
  return typeof value === 'string' ? value.trim() : '';
}

function assertHttpsInProduction(url: string): void {
  if (!import.meta.env.PROD) return;
  if (!url.startsWith('https://')) {
    throw new Error('VITE_API_BASE_URL must use HTTPS in production.');
  }
}

function validateRequiredEnv(): void {
  for (const key of REQUIRED_ENV_KEYS) {
    if (!readEnv(key)) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }
}

validateRequiredEnv();

const apiBaseUrl = readEnv('VITE_API_BASE_URL');
assertHttpsInProduction(apiBaseUrl);

export const env = {
  appName: readEnv('VITE_APP_NAME') || 'Arena 51',
  apiBaseUrl,
  enableDevtools: readEnv('VITE_ENABLE_DEVTOOLS') === 'true' && !import.meta.env.PROD,
  isProd: import.meta.env.PROD,
  isDev: import.meta.env.DEV,
} as const;
