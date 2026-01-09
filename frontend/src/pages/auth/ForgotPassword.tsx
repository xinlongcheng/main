import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, ArrowLeft, Gamepad2, CheckCircle } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import LoadingSpinner from '../../components/ui/LoadingSpinner'

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  
  const { forgotPassword } = useAuth()
  const navigate = useNavigate()

  const validateEmail = (): boolean => {
    if (!email.trim()) {
      setError('请输入邮箱地址')
      return false
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('请输入有效的邮箱地址')
      return false
    }
    
    setError('')
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateEmail()) return
    
    setIsLoading(true)
    try {
      await forgotPassword(email)
      setIsSubmitted(true)
    } catch (error: any) {
      setError(error.message || '发送失败，请稍后重试')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEmailChange = (value: string) => {
    setEmail(value)
    if (error) setError('')
  }

  if (isSubmitted) {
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
              邮件已发送
            </h2>
            <p className="mt-2 text-secondary-600">
              我们已向您的邮箱发送了重置密码的链接
            </p>
          </div>

          {/* 成功信息 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-secondary-200">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center mx-auto">
                <Mail className="w-6 h-6 text-success-600" />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                  请检查您的邮箱
                </h3>
                <p className="text-secondary-600">
                  我们已向 <span className="font-medium text-primary-600">{email}</span> 发送了重置密码的链接。
                  请点击邮件中的链接来重置您的密码。
                </p>
              </div>

              <div className="pt-4 border-t border-secondary-200">
                <p className="text-sm text-secondary-500 mb-4">
                  没有收到邮件？请检查垃圾邮件文件夹，或
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-primary-600 hover:text-primary-700 font-medium ml-1"
                  >
                    重新发送
                  </button>
                </p>
                
                <button
                  onClick={() => navigate('/login')}
                  className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-3 px-4 rounded-xl font-medium hover:from-primary-600 hover:to-secondary-600 transition-all"
                >
                  返回登录
                </button>
              </div>
            </div>
          </div>

          {/* 提示信息 */}
          <div className="text-center">
            <p className="text-sm text-secondary-500">
              重置链接将在24小时后失效
            </p>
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
            忘记密码
          </h2>
          <p className="mt-2 text-secondary-600">
            输入您的邮箱地址，我们将发送重置密码的链接
          </p>
        </div>

        {/* 重置密码表单 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-secondary-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 邮箱输入 */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-2">
                邮箱地址
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all ${
                    error ? 'border-danger-500' : 'border-secondary-300'
                  }`}
                  placeholder="请输入您的注册邮箱"
                />
                {error && (
                  <p className="mt-1 text-sm text-danger-500">{error}</p>
                )}
              </div>
            </div>

            {/* 发送重置链接按钮 */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-3 px-4 rounded-xl font-medium hover:from-primary-600 hover:to-secondary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <LoadingSpinner size="sm" />
              ) : (
                <Mail className="w-5 h-5" />
              )}
              <span>{isLoading ? '发送中...' : '发送重置链接'}</span>
            </button>
          </form>

          {/* 返回登录链接 */}
          <div className="mt-6 text-center">
            <Link 
              to="/login" 
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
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
                请确保您输入的邮箱地址与注册时使用的邮箱一致。
                重置链接将发送到该邮箱，请妥善保管。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword