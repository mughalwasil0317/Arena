import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';
import { env } from '@/config/env';
import { HTTP_STATUS, REQUEST_TIMEOUT_MS } from '@/constants';
import { applyCsrfHeader, tokenStorage } from '@/utils/security';

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: REQUEST_TIMEOUT_MS,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = tokenStorage.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const method = (config.method ?? 'get').toLowerCase();
  if (method !== 'get' && method !== 'head' && method !== 'options') {
    const secured = applyCsrfHeader({});
    Object.entries(secured).forEach(([key, value]) => {
      config.headers.set(key, value);
    });
  }

  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const status = error.response?.status;

    if (status === HTTP_STATUS.unauthorized) {
      tokenStorage.clear();
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      'Unexpected network error';

    return Promise.reject({
      message,
      status,
      code: error.code,
    });
  },
);
