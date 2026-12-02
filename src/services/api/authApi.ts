import { axiosInstance } from './axiosInstance';
import { AUTH_ENDPOINTS } from './endpoints';
import type { AuthUser, LoginPayload, LoginResponse } from '@/features/auth/types';

export async function loginRequest(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await axiosInstance.post<LoginResponse>(AUTH_ENDPOINTS.login, payload);
  return data;
}

export async function logoutRequest(): Promise<void> {
  await axiosInstance.post(AUTH_ENDPOINTS.logout);
}

export async function fetchCurrentUser(): Promise<AuthUser> {
  const { data } = await axiosInstance.get<AuthUser>(AUTH_ENDPOINTS.me);
  return data;
}
