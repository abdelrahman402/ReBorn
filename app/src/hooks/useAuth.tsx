import { useState, useEffect, useCallback, createContext, useContext, ReactNode } from 'react'
import { authService } from '../services/authService'
import { storage } from '../utils/storage'
import type { User } from '../types/api'

interface AuthContextType {
  user: User | null
  loading: boolean
  initializing: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)
  const [initializing, setInitializing] = useState(true)

  // Initialize: check if user is already logged in
  useEffect(() => {
    const initAuth = async () => {
      const token = storage.getAccessToken()
      const cachedUser = storage.getUser()

      if (token) {
        if (cachedUser) {
          setUser(cachedUser)
        }

        try {
          const userData = await authService.me()
          setUser(userData)
        } catch (error) {
          console.error('Failed to fetch user profile', error)
          storage.clearAuth()
          setUser(null)
        }
      }

      setInitializing(false)
    }

    initAuth()
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true)
    try {
      const response = await authService.login({ username: email, password })
      const user: User = {
        username: response.username,
        fullName: response.fullName,
      }
      setUser(user)
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    setLoading(true)
    try {
      await authService.logout()
    } finally {
      setUser(null)
      setLoading(false)
    }
  }, [])

  const value: AuthContextType = {
    user,
    loading,
    initializing,
    login,
    logout,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}