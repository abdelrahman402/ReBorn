import api from './api'
import { API_ENDPOINTS } from '../config/constants'
import { storage } from '../utils/storage'
import type { LoginRequest, LoginResponse, User } from '../types/api'

export const authService = {
  login: async (payload: LoginRequest): Promise<LoginResponse> => {
    const { data } = await api.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, payload)

    // Store token
    if (data.token) {
      storage.setAccessToken(data.token)
    }

    // Create user object from response
    const user: User = {
      username: data.username,
      fullName: data.fullName,
    }
    storage.setUser(user)

    return data
  },

  logout: async (): Promise<void> => {
    try {
      await api.post(API_ENDPOINTS.AUTH.LOGOUT)
    } catch (error) {
      // Ignore errors during logout
      console.warn('Logout API call failed', error)
    } finally {
      storage.clearAuth()
    }
  },

  me: async (): Promise<User> => {
    const { data } = await api.get<User | { user: User }>(API_ENDPOINTS.AUTH.ME)
    // Handle both { user } and direct user response
    const user = 'user' in data ? data.user : data
    storage.setUser(user)
    return user
  },

  refresh: async (refreshToken: string): Promise<{ accessToken: string }> => {
    const { data } = await api.post(API_ENDPOINTS.AUTH.REFRESH, { refreshToken })
    return data
  },
}