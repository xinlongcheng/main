import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import axios from 'axios'

interface User {
  id: string
  email: string
  username: string
  role: 'user' | 'admin'
  avatar?: string
  lastLogin?: string
  createdAt?: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, username: string) => Promise<void>
  logout: () => void
  forgotPassword: (email: string) => Promise<void>
  updateProfile: (data: { username?: string; avatar?: string }) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// API基础配置
const API_BASE_URL = '/api'

axios.defaults.baseURL = API_BASE_URL

// 请求拦截器：添加认证令牌
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器：处理认证错误
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // 初始化：检查本地存储的认证状态
  useEffect(() => {
    const initializeAuth = async () => {
      const savedToken = localStorage.getItem('token')
      const savedUser = localStorage.getItem('user')

      if (savedToken && savedUser) {
        try {
          // 验证令牌有效性
          const response = await axios.get('/auth/verify')
          if (response.data.success) {
            setToken(savedToken)
            setUser(response.data.user)
            axios.defaults.headers.common['Authorization'] = `Bearer ${savedToken}`
          } else {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
          }
        } catch (error) {
          console.error('Token验证失败:', error)
          localStorage.removeItem('token')
          localStorage.removeItem('user')
        }
      }
      
      setIsLoading(false)
    }

    initializeAuth()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post('/auth/login', { email, password })
      
      if (response.data.success) {
        const { token: newToken, user: userData } = response.data
        
        setToken(newToken)
        setUser(userData)
        
        localStorage.setItem('token', newToken)
        localStorage.setItem('user', JSON.stringify(userData))
        
        axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
      }
    } catch (error: any) {
      const message = error.response?.data?.message || '登录失败，请稍后重试'
      throw new Error(message)
    }
  }

  const register = async (email: string, password: string, username: string) => {
    try {
      const response = await axios.post('/auth/register', { email, password, username })
      
      if (response.data.success) {
        const { token: newToken, user: userData } = response.data
        
        setToken(newToken)
        setUser(userData)
        
        localStorage.setItem('token', newToken)
        localStorage.setItem('user', JSON.stringify(userData))
        
        axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
      }
    } catch (error: any) {
      const message = error.response?.data?.message || '注册失败，请稍后重试'
      throw new Error(message)
    }
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    delete axios.defaults.headers.common['Authorization']
  }

  const forgotPassword = async (email: string) => {
    try {
      const response = await axios.post('/auth/forgot-password', { email })
      
      if (!response.data.success) {
        throw new Error(response.data.message || '发送重置邮件失败')
      }
    } catch (error: any) {
      const message = error.response?.data?.message || '发送重置邮件失败，请稍后重试'
      throw new Error(message)
    }
  }

  const updateProfile = async (data: { username?: string; avatar?: string }) => {
    try {
      const response = await axios.put('/users/profile', data)
      
      if (response.data.success) {
        setUser(response.data.user)
        localStorage.setItem('user', JSON.stringify(response.data.user))
      }
    } catch (error: any) {
      const message = error.response?.data?.message || '更新个人信息失败'
      throw new Error(message)
    }
  }

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    login,
    register,
    logout,
    forgotPassword,
    updateProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext