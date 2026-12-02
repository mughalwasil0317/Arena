export const APP_ROUTES = {
  home: '/',
  login: '/login',
  offers: '/offers',
  gallery: '/gallery',
  events: '/events',
  terms: '/terms',
  privacy: '/privacy',
  notFound: '*',
} as const;

export const SECTION_IDS = {
  home: 'home',
  games: 'games',
  experience: 'experience',
  pricing: 'pricing',
  offers: 'offers',
  tournaments: 'tournaments',
  booking: 'booking',
  location: 'location',
} as const;

export const STORAGE_KEYS = {
  accessToken: 'arena.secure.access',
  refreshToken: 'arena.secure.refresh',
} as const;

export const HTTP_STATUS = {
  unauthorized: 401,
  forbidden: 403,
  tooManyRequests: 429,
} as const;

export const REQUEST_TIMEOUT_MS = 15_000;

export const PLACEHOLDER_IMAGE =
  'https://picsum.photos/seed/arena51/1200/800';
