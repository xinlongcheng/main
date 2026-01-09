import React, { useState } from 'react'
import { 
  Edit3, 
  Save, 
  X, 
  Award, 
  Trophy, 
  Star, 
  BarChart3,
  Clock,
  Target,
  Globe,
  Camera,
  Lock,
  Mail,
  Settings,
  Bell,
  Shield,
  Calendar
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

interface UserProfile {
  id: string
  username: string
  email: string
  avatar?: string
  bio?: string
  location?: string
  website?: string
  joinDate: Date
  lastLogin: Date
}

interface UserStats {
  totalGames: number
  totalScore: number
  averageAccuracy: number
  highestScore: number
  currentRank: number
  achievements: number
  testCasesCompleted: number
  totalPlayTime: number // in minutes
}

interface Achievement {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  unlocked: boolean
  unlockedAt?: Date
  progress?: number
  total?: number
}

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState<UserProfile>({
    id: user?.id || '1',
    username: user?.username || '当前用户',
    email: user?.email || 'user@example.com',
    joinDate: new Date('2024-01-01'),
    lastLogin: new Date()
  })
  const [stats] = useState<UserStats>({
    totalGames: 24,
    totalScore: 1950,
    averageAccuracy: 92,
    highestScore: 285,
    currentRank: 6,
    achievements: 6,
    testCasesCompleted: 18,
    totalPlayTime: 3420 // 57小时
  })

  const achievements: Achievement[] = [
    {
      id: '1',
      name: '测试新手',
      description: '完成第一个测试用例',
      icon: <Star className="w-6 h-6" />,
      unlocked: true,
      unlockedAt: new Date('2024-01-02')
    },
    {
      id: '2',
      name: '速度之星',
      description: '在速度测试中获得满分',
      icon: <Clock className="w-6 h-6" />,
      unlocked: true,
      unlockedAt: new Date('2024-01-10')
    },
    {
      id: '3',
      name: '精准大师',
      description: '连续10个测试用例100%准确',
      icon: <Target className="w-6 h-6" />,
      unlocked: true,
      unlockedAt: new Date('2024-01-15')
    },
    {
      id: '4',
      name: '耐力挑战者',
      description: '连续游戏超过1小时',
      icon: <Award className="w-6 h-6" />,
      unlocked: true,
      unlockedAt: new Date('2024-01-20')
    },
    {
      id: '5',
      name: '排行榜前十',
      description: '进入排行榜前十名',
      icon: <Trophy className="w-6 h-6" />,
      unlocked: true,
      unlockedAt: new Date('2024-01-25')
    },
    {
      id: '6',
      name: '测试专家',
      description: '完成50个测试用例',
      icon: <BarChart3 className="w-6 h-6" />,
      unlocked: true,
      unlockedAt: new Date('2024-02-01')
    },
    {
      id: '7',
      name: '完美主义者',
      description: '所有测试用例准确率95%以上',
      icon: <Star className="w-6 h-6" />,
      unlocked: false,
      progress: 85,
      total: 100
    },
    {
      id: '8',
      name: '游戏大师',
      description: '完成所有游戏模式',
      icon: <Trophy className="w-6 h-6" />,
      unlocked: false,
      progress: 3,
      total: 4
    }
  ]

  const recentActivities = [
    {
      id: '1',
      type: 'game',
      title: '完成了速度测试挑战',
      description: '得分: 285 | 准确率: 98%',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      scoreChange: +25
    },
    {
      id: '2',
      type: 'achievement',
      title: '解锁了"测试专家"成就',
      description: '完成50个测试用例',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      scoreChange: +50
    },
    {
      id: '3',
      type: 'testcase',
      title: '执行了用户登录功能测试',
      description: '结果: 通过',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      scoreChange: +10
    },
    {
      id: '4',
      type: 'rank',
      title: '排名上升至第6位',
      description: '前进了2个名次',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      scoreChange: +30
    }
  ]

  const handleSave = async () => {
    try {
      if (updateProfile) {
        await updateProfile({
          username: profile.username,
          avatar: profile.avatar
        })
      }
      setIsEditing(false)
    } catch (error) {
      console.error('保存个人资料失败:', error)
    }
  }

  const handleCancel = () => {
    setProfile({
      id: user?.id || '1',
      username: user?.username || '当前用户',
      email: user?.email || 'user@example.com',
      joinDate: new Date('2024-01-01'),
      lastLogin: new Date()
    })
    setIsEditing(false)
  }

  const formatPlayTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}小时${mins}分钟`
  }

  const formatDate = (date: Date | undefined | null) => {
    if (!date) return '未知日期'
    return date.toLocaleDateString('zh-CN')
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    
    if (diffMins < 60) return `${diffMins}分钟前`
    if (diffHours < 24) return `${diffHours}小时前`
    if (diffDays < 7) return `${diffDays}天前`
    return date.toLocaleDateString('zh-CN')
  }

  const unlockedAchievements = achievements.filter(a => a.unlocked)

  return (
    <div className="min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 页面头部 */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-secondary-900 mb-2">个人资料</h1>
            <p className="text-xl text-secondary-600">
              管理你的个人资料和游戏数据
            </p>
          </div>
          
          <div className="flex space-x-3 mt-4 lg:mt-0">
            {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                className="bg-primary-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-600 transition-all flex items-center space-x-2"
              >
                <Edit3 className="w-5 h-5" />
                <span>编辑资料</span>
              </button>
            ) : (
              <>
                <button 
                  onClick={handleSave}
                  className="bg-success-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-success-600 transition-all flex items-center space-x-2"
                >
                  <Save className="w-5 h-5" />
                  <span>保存</span>
                </button>
                <button 
                  onClick={handleCancel}
                  className="bg-secondary-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-secondary-600 transition-all flex items-center space-x-2"
                >
                  <X className="w-5 h-5" />
                  <span>取消</span>
                </button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧栏 - 个人资料和统计 */}
          <div className="lg:col-span-1 space-y-6">
            {/* 个人资料卡片 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
              <div className="text-center">
                {/* 头像 */}
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    {profile.username.charAt(0).toUpperCase()}
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 bg-primary-500 text-white p-2 rounded-full hover:bg-primary-600 transition-colors">
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>
                
                {/* 用户名 */}
                {isEditing ? (
                  <input
                    type="text"
                    value={profile.username}
                    onChange={(e) => setProfile({...profile, username: e.target.value})}
                    className="text-2xl font-bold text-secondary-900 text-center bg-transparent border-b border-primary-500 focus:outline-none mb-2"
                  />
                ) : (
                  <h2 className="text-2xl font-bold text-secondary-900 mb-2">
                    {profile.username}
                  </h2>
                )}
                
                {/* 邮箱 */}
                {isEditing ? (
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                    className="text-secondary-600 text-center bg-transparent border-b border-primary-500 focus:outline-none mb-4 w-full"
                  />
                ) : (
                  <p className="text-secondary-600 mb-4">{profile.email}</p>
                )}
                
                {/* 个人简介 */}
                {isEditing ? (
                  <textarea
                    value={profile.bio || ''}
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                    placeholder="添加个人简介..."
                    className="w-full h-20 p-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  />
                ) : (
                  <p className="text-secondary-700 mb-4">
                    {profile.bio || '这个人很懒，什么都没有写...'}
                  </p>
                )}
                
                {/* 其他信息 */}
                <div className="space-y-2 text-sm text-secondary-600">
                  {isEditing ? (
                    <>
                      <div className="flex items-center space-x-2">
                        <Globe className="w-4 h-4" />
                        <input
                          type="text"
                          value={profile.location || ''}
                          onChange={(e) => setProfile({...profile, location: e.target.value})}
                          placeholder="位置"
                          className="bg-transparent border-b border-primary-500 focus:outline-none flex-1"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Globe className="w-4 h-4" />
                        <input
                          type="url"
                          value={profile.website || ''}
                          onChange={(e) => setProfile({...profile, website: e.target.value})}
                          placeholder="个人网站"
                          className="bg-transparent border-b border-primary-500 focus:outline-none flex-1"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      {profile.location && (
                        <div className="flex items-center space-x-2">
                          <Globe className="w-4 h-4" />
                          <span>{profile.location}</span>
                        </div>
                      )}
                      {profile.website && (
                        <div className="flex items-center space-x-2">
                          <Globe className="w-4 h-4" />
                          <a href={profile.website} className="text-primary-600 hover:underline">
                            {profile.website}
                          </a>
                        </div>
                      )}
                    </>
                  )}
                  
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>加入时间: {formatDate(profile.joinDate)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>最后登录: {formatTimeAgo(profile.lastLogin)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 统计卡片 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
              <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center space-x-2">
                <BarChart3 className="w-5 h-5" />
                <span>游戏统计</span>
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">总游戏次数</span>
                  <span className="font-semibold text-secondary-900">{stats.totalGames}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">总得分</span>
                  <span className="font-semibold text-primary-600">{stats.totalScore}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">平均准确率</span>
                  <span className="font-semibold text-success-600">{stats.averageAccuracy}%</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">最高分</span>
                  <span className="font-semibold text-warning-600">{stats.highestScore}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">当前排名</span>
                  <span className="font-semibold text-secondary-900">#{stats.currentRank}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">获得成就</span>
                  <span className="font-semibold text-secondary-900">{stats.achievements}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">完成测试用例</span>
                  <span className="font-semibold text-secondary-900">{stats.testCasesCompleted}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-secondary-600">总游戏时间</span>
                  <span className="font-semibold text-secondary-900">{formatPlayTime(stats.totalPlayTime)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧内容 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 成就部分 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-secondary-900 flex items-center space-x-2">
                  <Award className="w-5 h-5" />
                  <span>成就 ({unlockedAchievements.length}/{achievements.length})</span>
                </h3>
                <div className="text-sm text-secondary-600">
                  进度: {Math.round((unlockedAchievements.length / achievements.length) * 100)}%
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div 
                    key={achievement.id}
                    className={`p-4 rounded-xl border transition-all ${
                      achievement.unlocked 
                        ? 'bg-success-50 border-success-200' 
                        : 'bg-secondary-50 border-secondary-200 opacity-60'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        achievement.unlocked 
                          ? 'bg-success-100 text-success-600' 
                          : 'bg-secondary-100 text-secondary-600'
                      }`}>
                        {achievement.icon}
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-medium text-secondary-900">
                          {achievement.name}
                        </h4>
                        <p className="text-sm text-secondary-600">
                          {achievement.description}
                        </p>
                        
                        {achievement.unlocked && achievement.unlockedAt && (
                          <p className="text-xs text-success-600 mt-1">
                            解锁于: {formatDate(achievement.unlockedAt)}
                          </p>
                        )}
                        
                        {!achievement.unlocked && achievement.progress !== undefined && (
                          <div className="mt-2">
                            <div className="flex justify-between text-xs text-secondary-600 mb-1">
                              <span>进度</span>
                              <span>{achievement.progress}/{achievement.total}</span>
                            </div>
                            <div className="w-full bg-secondary-200 rounded-full h-2">
                              <div 
                                className="bg-primary-500 h-2 rounded-full"
                                style={{ width: `${(achievement.progress / achievement.total!) * 100}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 最近活动 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
              <h3 className="text-lg font-semibold text-secondary-900 mb-6 flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>最近活动</span>
              </h3>
              
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 hover:bg-secondary-50 rounded-lg transition-colors">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'game' ? 'bg-primary-100 text-primary-600' :
                      activity.type === 'achievement' ? 'bg-success-100 text-success-600' :
                      activity.type === 'testcase' ? 'bg-warning-100 text-warning-600' :
                      'bg-secondary-100 text-secondary-600'
                    }`}>
                      {activity.type === 'game' && <Trophy className="w-5 h-5" />}
                      {activity.type === 'achievement' && <Award className="w-5 h-5" />}
                      {activity.type === 'testcase' && <BarChart3 className="w-5 h-5" />}
                      {activity.type === 'rank' && <Star className="w-5 h-5" />}
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-medium text-secondary-900">
                        {activity.title}
                      </h4>
                      <p className="text-sm text-secondary-600">
                        {activity.description}
                      </p>
                      <p className="text-xs text-secondary-500 mt-1">
                        {formatTimeAgo(activity.timestamp)}
                      </p>
                    </div>
                    
                    <div className={`text-sm font-medium ${
                      activity.scoreChange > 0 ? 'text-success-600' : 'text-danger-600'
                    }`}>
                      {activity.scoreChange > 0 ? '+' : ''}{activity.scoreChange}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 设置选项 */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
              <h3 className="text-lg font-semibold text-secondary-900 mb-6 flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>账户设置</span>
              </h3>
              
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-3 hover:bg-secondary-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Bell className="w-5 h-5 text-secondary-600" />
                    <span className="text-secondary-900">通知设置</span>
                  </div>
                  <span className="text-secondary-400">→</span>
                </button>
                
                <button className="w-full flex items-center justify-between p-3 hover:bg-secondary-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-secondary-600" />
                    <span className="text-secondary-900">隐私设置</span>
                  </div>
                  <span className="text-secondary-400">→</span>
                </button>
                
                <button className="w-full flex items-center justify-between p-3 hover:bg-secondary-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Lock className="w-5 h-5 text-secondary-600" />
                    <span className="text-secondary-900">更改密码</span>
                  </div>
                  <span className="text-secondary-400">→</span>
                </button>
                
                <button className="w-full flex items-center justify-between p-3 hover:bg-secondary-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-secondary-600" />
                    <span className="text-secondary-900">邮箱偏好</span>
                  </div>
                  <span className="text-secondary-400">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile