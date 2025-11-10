export interface User {
  id?: string
  username: string
  fullName: string
  email?: string
  avatar?: string
  role?: string
}

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  username: string
  fullName: string
  token: string
}

export interface RefreshTokenRequest {
  refreshToken: string
}

export interface RefreshTokenResponse {
  accessToken: string
  refreshToken?: string
}

export interface ApiError {
  message: string
  code?: string
  status?: number
  errors?: Record<string, string[]>
}

export interface DashboardCard {
  id: string
  title: string
  description: string
  link?: string
}

export interface DashboardData {
  cards: DashboardCard[]
  activity: string[]
  stats?: Record<string, number>
}