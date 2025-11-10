export const CONFIG = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api',
  DEBUG: import.meta.env.VITE_DEBUG === 'true',
} as const

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'rb_access_token',
  REFRESH_TOKEN: 'rb_refresh_token',
  USER: 'rb_user',
} as const

export const ROUTES = {
  LOGIN: '/',
  HOME: '/home',
  DASHBOARD: '/dashboard',
} as const

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  DASHBOARD: '/dashboard',
} as const