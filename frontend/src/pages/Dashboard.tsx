import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  FileText, 
  Gamepad2, 
  Trophy, 
  Users, 
  CheckCircle, 
  AlertTriangle,
  Star,
  Zap,
  Clock,
  ShoppingCart,
  Package
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

interface DashboardStats {
  totalTestCases: number
  completedTestCases: number
  pendingTestCases: number
  totalGamesPlayed: number
  highScore: number
  currentRank: number
  achievements: number
}

interface RecentActivity {
  id: string
  type: 'test_case' | 'game' | 'achievement'
  title: string
  description: string
  timestamp: Date
  icon: React.ReactNode
}

const Dashboard: React.FC = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState<DashboardStats>({
    totalTestCases: 0,
    completedTestCases: 0,
    pendingTestCases: 0,
    totalGamesPlayed: 0,
    highScore: 0,
    currentRank: 0,
    achievements: 0
  })
  
  const [recentActivities, setRecentActivities] = useState<RecentActivity[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // 模拟加载数据
    const loadDashboardData = async () => {
      setIsLoading(true)
      
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // 模拟数据
      setStats({
        totalTestCases: 24,
        completedTestCases: 18,
        pendingTestCases: 6,
        totalGamesPlayed: 12,
        highScore: 850,
        currentRank: 5,
        achievements: 8
      })
      
      setRecentActivities([
        {
          id: '1',
          type: 'test_case',
          title: '用户登录功能测试',
          description: '测试用例已完成',
          timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30分钟前
          icon: <CheckCircle className="w-5 h-5 text-success-500" />
        },
        {
          id: '2',
          type: 'game',
          title: '测试大师挑战赛',
          description: '获得新高分：850分',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2小时前
          icon: <Trophy className="w-5 h-5 text-warning-500" />
        },
        {
          id: '3',
          type: 'achievement',
          title: '新成就解锁',
          description: '获得"测试专家"成就',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5小时前
          icon: <Star className="w-5 h-5 text-primary-500" />
        },
        {
          id: '4',
          type: 'test_case',
          title: '支付功能测试',
          description: '测试用例待处理',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8小时前
          icon: <AlertTriangle className="w-5 h-5 text-warning-500" />
        }
      ])
      
      setIsLoading(false)
    }
    
    loadDashboardData()
  }, [])

  const completionRate = stats.totalTestCases > 0 
    ? Math.round((stats.completedTestCases / stats.totalTestCases) * 100) 
    : 0

  const quickActions = [
    {
      title: '测试用例管理',
      description: '创建和管理测试用例',
      icon: FileText,
      link: '/test-cases',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50'
    },
    {
      title: '电商中心',
      description: '浏览商品和管理订单',
      icon: ShoppingCart,
      link: '/ecommerce',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50'
    },
    {
      title: '订单管理',
      description: '查看和处理订单',
      icon: Package,
      link: '/ecommerce/orders',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50'
    },
    {
      title: '用户管理',
      description: '管理团队成员',
      icon: Users,
      link: '/profile',
      color: 'from-green-500 to-teal-500',
      bgColor: 'bg-green-50'
    }
  ]

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-secondary-600">加载仪表板数据中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 欢迎区域 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">
            欢迎回来，{user?.username}！
          </h1>
          <p className="text-secondary-600">
            今天也是提升测试效率的好日子
          </p>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* 测试用例统计 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-blue-600">{stats.totalTestCases}</span>
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">测试用例总数</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-secondary-600">
                已完成 {stats.completedTestCases} / {stats.totalTestCases}
              </span>
              <span className="text-sm font-medium text-blue-600">{completionRate}%</span>
            </div>
            <div className="w-full bg-secondary-200 rounded-full h-2 mt-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>

          {/* 游戏统计 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Gamepad2 className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-purple-600">{stats.totalGamesPlayed}</span>
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">游戏次数</h3>
            <p className="text-sm text-secondary-600">最高分：{stats.highScore}</p>
          </div>

          {/* 排名统计 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-2xl font-bold text-orange-600">#{stats.currentRank}</span>
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">当前排名</h3>
            <p className="text-sm text-secondary-600">平台前10%</p>
          </div>

          {/* 成就统计 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-green-600">{stats.achievements}</span>
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">获得成就</h3>
            <p className="text-sm text-secondary-600">继续努力解锁更多</p>
          </div>
        </div>

        {/* 快速操作 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-secondary-900 mb-6">快速操作</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className="group block"
              >
                <div className={`${action.bgColor} rounded-2xl p-6 border border-transparent group-hover:border-${action.color.split('-')[1]}-300 transition-all duration-300 group-hover:shadow-lg`}>
                  <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                    {action.title}
                  </h3>
                  <p className="text-sm text-secondary-600">
                    {action.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* 最近活动 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-secondary-900">最近活动</h2>
            <Clock className="w-5 h-5 text-secondary-400" />
          </div>
          
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-secondary-50 transition-colors">
                <div className="flex-shrink-0">
                  {activity.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-secondary-900 truncate">
                    {activity.title}
                  </p>
                  <p className="text-sm text-secondary-600 truncate">
                    {activity.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <p className="text-xs text-secondary-500">
                    {activity.timestamp.toLocaleTimeString('zh-CN', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard