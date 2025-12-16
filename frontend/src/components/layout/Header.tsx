import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { 
  Menu, 
  X, 
  User, 
  LogOut, 
  Settings, 
  Trophy, 
  TestTube,
  Gamepad2,
  BarChart3
} from 'lucide-react'

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const navigation = [
    { name: '仪表板', href: '/', icon: BarChart3 },
    { name: '测试用例', href: '/test-cases', icon: TestTube },
    { name: '游戏中心', href: '/game-center', icon: Gamepad2 },
    { name: '排行榜', href: '/leaderboard', icon: Trophy },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path: string) => {
    return location.pathname === path
  }

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-secondary-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                测试大师
              </span>
            </Link>
          </div>

          {/* 桌面导航 */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive(item.href) 
                      ? 'bg-primary-100 text-primary-700' 
                      : 'text-secondary-600 hover:text-primary-600 hover:bg-secondary-50'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* 用户菜单 - 桌面 */}
          {user ? (
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="text-sm">
                  <div className="font-medium text-secondary-900">{user.username}</div>
                  <div className="text-secondary-500">{user.role === 'admin' ? '管理员' : '用户'}</div>
                </div>
              </div>
              
              <div className="relative group">
                <button className="p-2 rounded-lg hover:bg-secondary-100 transition-colors">
                  <Settings className="w-5 h-5 text-secondary-600" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-secondary-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    to="/profile"
                    className="flex items-center space-x-2 px-4 py-3 text-sm text-secondary-700 hover:bg-secondary-50 rounded-t-lg"
                  >
                    <User className="w-4 h-4" />
                    <span>个人资料</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 w-full px-4 py-3 text-sm text-danger-600 hover:bg-danger-50 rounded-b-lg"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>退出登录</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="hidden md:flex items-center space-x-3">
              <Link
                to="/login"
                className="btn-outline text-sm"
              >
                登录
              </Link>
              <Link
                to="/register"
                className="btn-primary text-sm"
              >
                注册
              </Link>
            </div>
          )}

          {/* 移动菜单按钮 */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary-100 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-secondary-600" />
            ) : (
              <Menu className="w-6 h-6 text-secondary-600" />
            )}
          </button>
        </div>

        {/* 移动菜单 */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-secondary-200 py-4">
            <div className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`
                      flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium transition-all duration-200
                      ${isActive(item.href) 
                        ? 'bg-primary-100 text-primary-700' 
                        : 'text-secondary-600 hover:text-primary-600 hover:bg-secondary-50'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
              
              {user ? (
                <>
                  <div className="border-t border-secondary-200 pt-2 mt-2">
                    <Link
                      to="/profile"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium text-secondary-600 hover:text-primary-600 hover:bg-secondary-50"
                    >
                      <User className="w-5 h-5" />
                      <span>个人资料</span>
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout()
                        setIsMobileMenuOpen(false)
                      }}
                      className="flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-base font-medium text-danger-600 hover:bg-danger-50"
                    >
                      <LogOut className="w-5 h-5" />
                      <span>退出登录</span>
                    </button>
                  </div>
                  <div className="px-3 py-2 text-sm text-secondary-500">
                    欢迎，{user.username}
                  </div>
                </>
              ) : (
                <div className="border-t border-secondary-200 pt-2 mt-2 space-y-2">
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full text-center btn-outline"
                  >
                    登录
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full text-center btn-primary"
                  >
                    注册
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header