import { axiosInstance } from './axiosInstance';
import { USER_ENDPOINTS } from './endpoints';
import type { PaginatedResponse } from '@/types/api';
import type { AuthUser } from '@/features/auth/types';

export async function fetchUsers(): Promise<PaginatedResponse<AuthUser>> {
  const { data } = await axiosInstance.get<PaginatedResponse<AuthUser>>(USER_ENDPOINTS.list);
  return data;
}

export async function fetchUserById(id: string): Promise<AuthUser> {
  const { data } = await axiosInstance.get<AuthUser>(USER_ENDPOINTS.byId(id));
  return data;
}
