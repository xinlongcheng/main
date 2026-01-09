import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff, Key, Lock, CheckCircle, Gamepad2 } from 'lucide-react'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import axios from 'axios'

interface ResetPasswordFormData {
  newPassword: string
  confirmPassword: string
}

const ResetPassword: React.FC = () => {
  const [formData, setFormData] = useState<ResetPasswordFormData>({
    newPassword: '',
    confirmPassword: '',
  })
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState<Partial<ResetPasswordFormData & { general: string }>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const token = searchParams.get('token')

  const validateForm = (): boolean => {
    const newErrors: Partial<ResetPasswordFormData & { general: string }> = {}
    
    if (!formData.newPassword) {
      newErrors.newPassword = '请输入新密码'
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = '密码至少需要6位字符'
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = '请确认新密码'
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致'
    }
    
    if (!token) {
      newErrors.general = '无效的重置链接'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsLoading(true)
    try {
      const response = await axios.post('/auth/reset-password', {
        token,
        newPassword: formData.newPassword
      })
      
      if (response.data.success) {
        setIsSuccess(true)
        setTimeout(() => {
          navigate('/login')
        }, 3000)
      }
    } catch (error: any) {
      setErrors({ 
        general: error.response?.data?.message || '重置密码失败，请稍后重试'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: keyof ResetPasswordFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
    if (errors.general) {
      setErrors(prev => ({ ...prev, general: undefined }))
    }
  }

  const passwordStrength = formData.newPassword ? (
    formData.newPassword.length >= 8 ? 'strong' :
    formData.newPassword.length >= 6 ? 'medium' : 'weak'
  ) : null

  if (isSuccess) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-8">
        <div className="max-w-md w-full space-y-8">
          {/* 头部 */}
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-success-500 to-primary-500 rounded-2xl flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-secondary-900">
              密码重置成功
            </h2>
            <p className="mt-2 text-secondary-600">
              您的密码已成功重置，请使用新密码登录
            </p>
          </div>

          {/* 成功信息 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-secondary-200">
            <div className="text-center space-y-6">
              <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6 text-success-600" />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                  密码已更新
                </h3>
                <p className="text-secondary-600">
                  您的账户密码已成功重置，现在可以使用新密码登录。
                </p>
              </div>

              <div className="pt-4 border-t border-secondary-200">
                <p className="text-sm text-secondary-500 mb-4">
                  页面将在3秒后自动跳转到登录页面
                </p>
                
                <button
                  onClick={() => navigate('/login')}
                  className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-3 px-4 rounded-xl font-medium hover:from-primary-600 hover:to-secondary-600 transition-all"
                >
                  立即登录
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!token) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-danger-500 to-warning-500 rounded-2xl flex items-center justify-center">
                <Key className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-secondary-900">
              无效的重置链接
            </h2>
            <p className="mt-2 text-secondary-600">
              该重置链接无效或已过期
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-secondary-200 text-center">
            <p className="text-secondary-600 mb-6">
              请重新申请密码重置链接
            </p>
            <Link 
              to="/forgot-password" 
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              重新申请重置链接
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full space-y-8">
        {/* 头部 */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center">
              <Gamepad2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-secondary-900">
            重置密码
          </h2>
          <p className="mt-2 text-secondary-600">
            请输入您的新密码
          </p>
        </div>

        {/* 重置密码表单 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-secondary-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 新密码输入 */}
            <div>
              <label htmlFor="newPassword" className="block text-sm font-medium text-secondary-700 mb-2">
                新密码
              </label>
              <div className="relative">
                <input
                  id="newPassword"
                  type={showNewPassword ? 'text' : 'password'}
                  value={formData.newPassword}
                  onChange={(e) => handleInputChange('newPassword', e.target.value)}
                  className={`w-full px-4 py-3 pr-12 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                    errors.newPassword ? 'border-danger-500' : 'border-secondary-300'
                  }`}
                  placeholder="请输入新密码（至少6位）"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400 hover:text-secondary-600 transition-colors"
                >
                  {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {errors.newPassword && (
                  <p className="mt-1 text-sm text-danger-500">{errors.newPassword}</p>
                )}
              </div>
              
              {/* 密码强度指示器 */}
              {passwordStrength && (
                <div className="mt-2">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 h-2 bg-secondary-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${
                          passwordStrength === 'weak' ? 'bg-danger-500 w-1/3' :
                          passwordStrength === 'medium' ? 'bg-warning-500 w-2/3' :
                          'bg-success-500 w-full'
                        }`}
                      />
                    </div>
                    <span className={`text-xs font-medium ${
                      passwordStrength === 'weak' ? 'text-danger-500' :
                      passwordStrength === 'medium' ? 'text-warning-500' :
                      'text-success-500'
                    }`}>
                      {passwordStrength === 'weak' ? '弱' :
                       passwordStrength === 'medium' ? '中' : '强'}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* 确认密码输入 */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-secondary-700 mb-2">
                确认新密码
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  className={`w-full px-4 py-3 pr-12 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                    errors.confirmPassword ? 'border-danger-500' : 'border-secondary-300'
                  }`}
                  placeholder="请再次输入新密码"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-400 hover:text-secondary-600 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-danger-500">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            {/* 通用错误信息 */}
            {errors.general && (
              <div className="bg-danger-50 border border-danger-200 rounded-xl p-4">
                <p className="text-danger-700 text-sm">{errors.general}</p>
              </div>
            )}

            {/* 重置按钮 */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-3 px-4 rounded-xl font-medium hover:from-primary-600 hover:to-secondary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <LoadingSpinner size="sm" />
              ) : (
                <Key className="w-5 h-5" />
              )}
              <span>{isLoading ? '重置中...' : '重置密码'}</span>
            </button>
          </form>

          {/* 返回登录链接 */}
          <div className="mt-6 text-center">
            <Link 
              to="/login" 
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              返回登录
            </Link>
          </div>
        </div>

        {/* 安全提示 */}
        <div className="bg-warning-50/50 rounded-xl p-4 border border-warning-200">
          <div className="flex items-start space-x-3">
            <div className="w-5 h-5 bg-warning-500 rounded-full flex items-center justify-center mt-0.5">
              <span className="text-white text-xs font-bold">!</span>
            </div>
            <div>
              <h4 className="text-sm font-medium text-warning-900 mb-1">安全提示</h4>
              <p className="text-xs text-warning-700">
                请设置一个强密码，包含字母、数字和特殊字符，确保账户安全。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword