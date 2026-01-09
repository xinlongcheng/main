import React, { useState, useEffect } from 'react'
import { Users, FileText, ShoppingCart, TrendingUp, Shield, Activity } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import axios from 'axios'

interface DashboardStats {
  totalUsers: number
  totalTestCases: number
  totalOrders: number
  activeUsers: number
  revenue: number
  growthRate: number
}

interface RecentActivity {
  id: string
  type: 'user_registered' | 'testcase_created' | 'order_placed'
  description: string
  timestamp: string
  user?: {
    id: string
    username: string
    email: string
  }
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  
  const { user: currentUser } = useAuth()

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true)
      const [statsResponse, activitiesResponse] = await Promise.all([
        axios.get('/admin/dashboard/stats'),
        axios.get('/admin/dashboard/activities')
      ])
      
      if (statsResponse.data.success) {
        setStats(statsResponse.data.data)
      }
      
      if (activitiesResponse.data.success) {
        setRecentActivities(activitiesResponse.data.data)
      }
    } catch (error: any) {
      setError(error.response?.data?.message || '获取仪表板数据失败')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (currentUser?.role === 'admin') {
      fetchDashboardData()
    }
  }, [currentUser])

  if (currentUser?.role !== 'admin') {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-danger-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-secondary-900 mb-2">
            访问被拒绝
          </h2>
          <p className="text-secondary-600">
            您需要管理员权限才能访问此页面
          </p>
        </div>
      </div>
    )
  }

  const formatNumber = (num: number) => {
    return num.toLocaleString('zh-CN')
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY'
    }).format(amount)
  }

  const formatDate = (dateString: string | undefined | null) => {
    if (!dateString) return '未知时间'
    return new Date(dateString).toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_registered':
        return <Users className="w-4 h-4 text-success-500" />
      case 'testcase_created':
        return <FileText className="w-4 h-4 text-primary-500" />
      case 'order_placed':
        return <ShoppingCart className="w-4 h-4 text-secondary-500" />
      default:
        return <Activity className="w-4 h-4 text-secondary-500" />
    }
  }

  return (
    <div className="min-h-[calc(100vh-80px)] p-6">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">
            管理员仪表板
          </h1>
          <p className="text-secondary-600">
            系统概览和关键指标
          </p>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="bg-danger-50 border border-danger-200 rounded-xl p-4 mb-6">
            <p className="text-danger-700">{error}</p>
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center items-center min-h-96">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <>
            {/* 统计卡片 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-secondary-600">总用户数</p>
                    <p className="text-2xl font-bold text-secondary-900 mt-1">
                      {stats ? formatNumber(stats.totalUsers) : '0'}
                    </p>
                    <p className="text-xs text-success-600 mt-1">
                      +{stats?.activeUsers || 0} 活跃用户
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-secondary-600">测试用例</p>
                    <p className="text-2xl font-bold text-secondary-900 mt-1">
                      {stats ? formatNumber(stats.totalTestCases) : '0'}
                    </p>
                    <p className="text-xs text-secondary-600 mt-1">
                      系统总数
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-success-50 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-success-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-secondary-600">总订单数</p>
                    <p className="text-2xl font-bold text-secondary-900 mt-1">
                      {stats ? formatNumber(stats.totalOrders) : '0'}
                    </p>
                    <p className="text-xs text-secondary-600 mt-1">
                      累计交易
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-secondary-50 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-secondary-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-secondary-600">总收入</p>
                    <p className="text-2xl font-bold text-secondary-900 mt-1">
                      {stats ? formatCurrency(stats.revenue) : '¥0'}
                    </p>
                    <p className="text-xs text-success-600 mt-1 flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +{stats?.growthRate || 0}% 增长
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-warning-50 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-warning-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* 最近活动 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
                <h3 className="text-lg font-semibold text-secondary-900 mb-4">
                  最近活动
                </h3>
                <div className="space-y-4">
                  {recentActivities.length === 0 ? (
                    <p className="text-secondary-500 text-center py-8">
                      暂无活动记录
                    </p>
                  ) : (
                    recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center mt-1">
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-secondary-900">
                            {activity.description}
                          </p>
                          {activity.user && (
                            <p className="text-xs text-secondary-500 mt-1">
                              用户: {activity.user.username} ({activity.user.email})
                            </p>
                          )}
                          <p className="text-xs text-secondary-400 mt-1">
                            {activity.timestamp ? formatDate(activity.timestamp) : '未知时间'}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* 快速操作 */}
              <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
                <h3 className="text-lg font-semibold text-secondary-900 mb-4">
                  快速操作
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <button className="bg-primary-50 hover:bg-primary-100 text-primary-700 p-4 rounded-lg transition-colors flex flex-col items-center justify-center">
                    <Users className="w-6 h-6 mb-2" />
                    <span className="text-sm font-medium">用户管理</span>
                  </button>
                  <button className="bg-success-50 hover:bg-success-100 text-success-700 p-4 rounded-lg transition-colors flex flex-col items-center justify-center">
                    <FileText className="w-6 h-6 mb-2" />
                    <span className="text-sm font-medium">测试用例</span>
                  </button>
                  <button className="bg-warning-50 hover:bg-warning-100 text-warning-700 p-4 rounded-lg transition-colors flex flex-col items-center justify-center">
                    <ShoppingCart className="w-6 h-6 mb-2" />
                    <span className="text-sm font-medium">订单管理</span>
                  </button>
                  <button className="bg-secondary-50 hover:bg-secondary-100 text-secondary-700 p-4 rounded-lg transition-colors flex flex-col items-center justify-center">
                    <Activity className="w-6 h-6 mb-2" />
                    <span className="text-sm font-medium">系统日志</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 系统状态 */}
            <div className="mt-6 bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
              <h3 className="text-lg font-semibold text-secondary-900 mb-4">
                系统状态
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center justify-between p-3 bg-success-50 rounded-lg">
                  <span className="text-sm font-medium text-success-700">数据库</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                    <span className="text-xs text-success-600">正常</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-success-50 rounded-lg">
                  <span className="text-sm font-medium text-success-700">API服务</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                    <span className="text-xs text-success-600">正常</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-success-50 rounded-lg">
                  <span className="text-sm font-medium text-success-700">前端应用</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                    <span className="text-xs text-success-600">正常</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard