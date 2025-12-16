import React, { useState, useEffect } from 'react'
import { 
  Trophy, 
  Crown, 
  TrendingUp, 
  Calendar, 
  Search,
  Award,
  Users,
  Clock,
  Filter
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

interface LeaderboardEntry {
  rank: number
  userId: string
  username: string
  score: number
  gamesPlayed: number
  accuracy: number
  level: number
  lastPlayed: Date
  achievements: number
}

interface GameType {
  id: string
  name: string
  icon: React.ReactNode
}

const Leaderboard: React.FC = () => {
  const { user } = useAuth()
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([])
  const [filteredData, setFilteredData] = useState<LeaderboardEntry[]>([])
  const [selectedGameType, setSelectedGameType] = useState<string>('all')
  const [timeRange, setTimeRange] = useState<string>('all-time')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  const gameTypes: GameType[] = [
    { id: 'all', name: '全部游戏', icon: <Trophy className="w-5 h-5" /> },
    { id: 'speed-testing', name: '速度测试', icon: <Clock className="w-5 h-5" /> },
    { id: 'accuracy-master', name: '精准大师', icon: <Award className="w-5 h-5" /> },
    { id: 'endurance-challenge', name: '耐力挑战', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'comprehensive-battle', name: '综合大作战', icon: <Users className="w-5 h-5" /> }
  ]

  const timeRanges = [
    { id: 'all-time', name: '全部时间' },
    { id: 'today', name: '今日' },
    { id: 'week', name: '本周' },
    { id: 'month', name: '本月' }
  ]

  // 模拟排行榜数据
  const mockLeaderboardData: LeaderboardEntry[] = [
    {
      rank: 1,
      userId: '1',
      username: '测试大师',
      score: 2850,
      gamesPlayed: 24,
      accuracy: 98,
      level: 10,
      lastPlayed: new Date(Date.now() - 1000 * 60 * 30),
      achievements: 12
    },
    {
      rank: 2,
      userId: '2',
      username: '质量守护者',
      score: 2670,
      gamesPlayed: 22,
      accuracy: 96,
      level: 9,
      lastPlayed: new Date(Date.now() - 1000 * 60 * 60),
      achievements: 10
    },
    {
      rank: 3,
      userId: '3',
      username: '代码猎人',
      score: 2450,
      gamesPlayed: 20,
      accuracy: 95,
      level: 9,
      lastPlayed: new Date(Date.now() - 1000 * 60 * 60 * 2),
      achievements: 9
    },
    {
      rank: 4,
      userId: '4',
      username: 'Bug终结者',
      score: 2300,
      gamesPlayed: 18,
      accuracy: 94,
      level: 8,
      lastPlayed: new Date(Date.now() - 1000 * 60 * 60 * 3),
      achievements: 8
    },
    {
      rank: 5,
      userId: '5',
      username: '质量先锋',
      score: 2150,
      gamesPlayed: 16,
      accuracy: 93,
      level: 8,
      lastPlayed: new Date(Date.now() - 1000 * 60 * 60 * 5),
      achievements: 7
    },
    {
      rank: 6,
      userId: '6',
      username: user?.username || '当前用户',
      score: 1950,
      gamesPlayed: 14,
      accuracy: 92,
      level: 7,
      lastPlayed: new Date(Date.now() - 1000 * 60 * 60 * 8),
      achievements: 6
    },
    // 添加更多模拟数据
    ...Array.from({ length: 14 }, (_, i) => ({
      rank: i + 7,
      userId: `${i + 7}`,
      username: `玩家${i + 7}`,
      score: 1800 - i * 50,
      gamesPlayed: 12 - Math.floor(i / 2),
      accuracy: 90 - i,
      level: 6 - Math.floor(i / 3),
      lastPlayed: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i + 1)),
      achievements: 5 - Math.floor(i / 4)
    }))
  ]

  useEffect(() => {
    // 模拟加载数据
    const loadLeaderboardData = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      setLeaderboardData(mockLeaderboardData)
      setFilteredData(mockLeaderboardData)
      setIsLoading(false)
    }
    
    loadLeaderboardData()
  }, [])

  useEffect(() => {
    // 过滤数据
    let filtered = [...leaderboardData]
    
    // 根据搜索查询过滤
    if (searchQuery) {
      filtered = filtered.filter(entry => 
        entry.username.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    // 根据时间范围过滤（这里简化处理，实际应该从API获取对应时间范围的数据）
    if (timeRange !== 'all-time') {
      const now = new Date()
      let startDate: Date
      
      switch (timeRange) {
        case 'today':
          startDate = new Date(now.setHours(0, 0, 0, 0))
          break
        case 'week':
          startDate = new Date(now.setDate(now.getDate() - 7))
          break
        case 'month':
          startDate = new Date(now.setMonth(now.getMonth() - 1))
          break
        default:
          startDate = new Date(0)
      }
      
      filtered = filtered.filter(entry => entry.lastPlayed >= startDate)
    }
    
    setFilteredData(filtered)
  }, [searchQuery, timeRange, leaderboardData])

  const getRankBadge = (rank: number) => {
    if (rank === 1) {
      return (
        <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
          <Crown className="w-4 h-4 text-white" />
        </div>
      )
    } else if (rank === 2) {
      return (
        <div className="w-8 h-8 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">2</span>
        </div>
      )
    } else if (rank === 3) {
      return (
        <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">3</span>
        </div>
      )
    } else {
      return (
        <div className="w-8 h-8 bg-secondary-100 rounded-full flex items-center justify-center">
          <span className="text-secondary-700 font-bold text-sm">{rank}</span>
        </div>
      )
    }
  }

  const getLevelColor = (level: number) => {
    if (level >= 8) return 'text-purple-600 bg-purple-100'
    if (level >= 5) return 'text-blue-600 bg-blue-100'
    if (level >= 3) return 'text-green-600 bg-green-100'
    return 'text-secondary-600 bg-secondary-100'
  }

  const formatLastPlayed = (date: Date) => {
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

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-secondary-600">加载排行榜数据中...</p>
        </div>
      </div>
    )
  }

  const currentUserRank = filteredData.find(entry => entry.userId === user?.id)?.rank || 0

  return (
    <div className="min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 页面头部 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-secondary-900 mb-4">排行榜</h1>
          <p className="text-xl text-secondary-600">
            看看谁是最强的测试大师
          </p>
        </div>

        {/* 顶部统计和筛选 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* 搜索框 */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索玩家..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* 筛选器 */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-secondary-500" />
                <select 
                  value={selectedGameType}
                  onChange={(e) => setSelectedGameType(e.target.value)}
                  className="border border-secondary-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {gameTypes.map(gameType => (
                    <option key={gameType.id} value={gameType.id}>
                      {gameType.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-secondary-500" />
                <select 
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="border border-secondary-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {timeRanges.map(range => (
                    <option key={range.id} value={range.id}>
                      {range.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* 排行榜顶部三位 */}
        {filteredData.length >= 3 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {filteredData.slice(0, 3).map((entry, index) => (
              <div 
                key={entry.userId}
                className={`bg-white/80 backdrop-blur-sm rounded-2xl p-6 border shadow-sm transform transition-transform hover:scale-105 ${
                  index === 0 ? 'border-yellow-300 shadow-lg' :
                  index === 1 ? 'border-gray-300' :
                  'border-orange-300'
                }`}
              >
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    {getRankBadge(entry.rank)}
                  </div>
                  
                  <h3 className="text-xl font-bold text-secondary-900 mb-2">
                    {entry.username}
                  </h3>
                  
                  <div className="text-3xl font-bold text-primary-600 mb-2">
                    {entry.score}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm text-secondary-600">
                    <div>等级 {entry.level}</div>
                    <div>准确率 {entry.accuracy}%</div>
                    <div>游戏 {entry.gamesPlayed}次</div>
                    <div>成就 {entry.achievements}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 排行榜列表 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-secondary-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-secondary-50 border-b border-secondary-200">
            <div className="grid grid-cols-12 gap-4 text-sm font-medium text-secondary-700">
              <div className="col-span-1">排名</div>
              <div className="col-span-3">玩家</div>
              <div className="col-span-2 text-center">分数</div>
              <div className="col-span-2 text-center">等级</div>
              <div className="col-span-2 text-center">准确率</div>
              <div className="col-span-2 text-center">最后游戏</div>
            </div>
          </div>
          
          <div className="divide-y divide-secondary-100">
            {filteredData.slice(3).map((entry) => (
              <div 
                key={entry.userId}
                className={`px-6 py-4 hover:bg-secondary-50 transition-colors ${
                  entry.userId === user?.id ? 'bg-primary-50 border-l-4 border-primary-500' : ''
                }`}
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-1">
                    {getRankBadge(entry.rank)}
                  </div>
                  
                  <div className="col-span-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">
                          {entry.username.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-secondary-900">
                          {entry.username}
                          {entry.userId === user?.id && (
                            <span className="ml-2 text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                              你
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-secondary-500">
                          {entry.gamesPlayed} 次游戏
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-span-2 text-center">
                    <span className="text-lg font-bold text-primary-600">
                      {entry.score}
                    </span>
                  </div>
                  
                  <div className="col-span-2 text-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(entry.level)}`}>
                      等级 {entry.level}
                    </span>
                  </div>
                  
                  <div className="col-span-2 text-center">
                    <span className={`text-sm font-medium ${
                      entry.accuracy >= 95 ? 'text-success-600' :
                      entry.accuracy >= 90 ? 'text-warning-600' : 'text-danger-600'
                    }`}>
                      {entry.accuracy}%
                    </span>
                  </div>
                  
                  <div className="col-span-2 text-center">
                    <span className="text-sm text-secondary-500">
                      {formatLastPlayed(entry.lastPlayed)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 当前用户排名信息 */}
        {currentUserRank > 0 && (
          <div className="mt-6 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">你的排名</h3>
                <p className="text-primary-100">
                  当前排名第 {currentUserRank} 位，继续努力！
                </p>
              </div>
              <div className="text-3xl font-bold">#{currentUserRank}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Leaderboard