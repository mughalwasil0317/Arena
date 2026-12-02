export const AUTH_ENDPOINTS = {
  login: '/auth/login',
  logout: '/auth/logout',
  me: '/auth/me',
} as const;

export const USER_ENDPOINTS = {
  list: '/users',
  byId: (id: string) => `/users/${encodeURIComponent(id)}`,
} as const;
