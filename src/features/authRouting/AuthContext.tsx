import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

type User = {
  id: string
  name: string
  email: string
}

type LoginPayload = {
  email: string
  password: string
}

type AuthContextValue = {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (credentials: LoginPayload) => Promise<void>
  logout: () => void
}

const AUTH_TOKEN_KEY = 'auth_token'
const API_BASE_URL = 'https://api.v2.react-learning.ru'

export const AuthContext = createContext<AuthContextValue | null>(null)

type AuthProviderProps = {
  children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const resetAuthState = useCallback(() => {
    setUser(null)
    setToken(null)
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(AUTH_TOKEN_KEY)
    }
  }, [])

  const fetchProfile = useCallback(async (authToken: string) => {
    const response = await fetch(`${API_BASE_URL}/users/me`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    })

    if (!response.ok) {
      throw new Error('Не удалось загрузить профиль')
    }

    const profileData = (await response.json()) as User
    setUser(profileData)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') {
      setIsLoading(false)
      return
    }

    const savedToken = window.localStorage.getItem(AUTH_TOKEN_KEY)
    if (!savedToken) {
      setIsLoading(false)
      return
    }

    setToken(savedToken)

    fetchProfile(savedToken)
      .catch(() => {
        resetAuthState()
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [fetchProfile, resetAuthState])

  const login = useCallback(
    async ({ email, password }: LoginPayload) => {
      setIsLoading(true)

      try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        })

        if (!response.ok) {
          throw new Error('Не удалось выполнить вход')
        }

        const { accessToken } = (await response.json()) as { accessToken?: string }

        if (!accessToken) {
          throw new Error('Сервер не вернул токен')
        }

        const bearerPrefix = 'Bearer '
        const receivedToken = accessToken.startsWith(bearerPrefix) ? accessToken.slice(bearerPrefix.length) : accessToken

        if (typeof window !== 'undefined') {
          window.localStorage.setItem(AUTH_TOKEN_KEY, receivedToken)
        }
        setToken(receivedToken)
        await fetchProfile(receivedToken)
      } catch (error) {
        resetAuthState()
        throw error
      } finally {
        setIsLoading(false)
      }
    },
    [fetchProfile, resetAuthState],
  )

  const logout = useCallback(() => {
    resetAuthState()
  }, [resetAuthState])

  const value = useMemo(
    () => ({
      user,
      token,
      isLoading,
      login,
      logout,
    }),
    [isLoading, login, logout, token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
