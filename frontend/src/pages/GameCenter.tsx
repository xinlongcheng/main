import React, { useState, useEffect } from 'react'
import { 
  Play, 
  Trophy, 
  Clock, 
  Target, 
  Zap, 
  Star, 
  Gamepad2,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'

interface Game {
  id: string
  name: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard'
  estimatedTime: number // 分钟
  icon: React.ReactNode
  color: string
  bgColor: string
}

interface GameSession {
  gameId: string
  score: number
  timeSpent: number // 秒
  accuracy: number // 百分比
  level: number
  completed: boolean
}

const GameCenter: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)
  const [gameSession, setGameSession] = useState<GameSession | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [timer, setTimer] = useState(0)
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [accuracy, setAccuracy] = useState(100)
  const [testCases, setTestCases] = useState<any[]>([])
  const [currentTestCaseIndex, setCurrentTestCaseIndex] = useState(0)

  const games: Game[] = [
    {
      id: 'speed-testing',
      name: '速度测试挑战',
      description: '在限定时间内完成尽可能多的测试用例',
      difficulty: 'easy',
      estimatedTime: 5,
      icon: <Zap className="w-8 h-8" />,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50'
    },
    {
      id: 'accuracy-master',
      name: '精准大师',
      description: '追求100%的测试准确率',
      difficulty: 'medium',
      estimatedTime: 10,
      icon: <Target className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'endurance-challenge',
      name: '耐力挑战赛',
      description: '长时间连续测试，考验持久力',
      difficulty: 'hard',
      estimatedTime: 15,
      icon: <Clock className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'comprehensive-battle',
      name: '综合大作战',
      description: '全面测试各种功能模块',
      difficulty: 'medium',
      estimatedTime: 12,
      icon: <Gamepad2 className="w-8 h-8" />,
      color: 'from-green-500 to-teal-500',
      bgColor: 'bg-green-50'
    }
  ]

  // 模拟测试用例数据
  const mockTestCases = [
    {
      id: '1',
      title: '用户登录功能测试',
      description: '验证用户能够成功登录系统',
      steps: [
        '输入正确的用户名和密码',
        '点击登录按钮',
        '验证跳转到仪表板页面'
      ],
      expectedResult: '用户成功登录并跳转到仪表板'
    },
    {
      id: '2',
      title: '密码重置功能测试',
      description: '验证用户能够成功重置密码',
      steps: [
        '点击忘记密码链接',
        '输入注册邮箱',
        '点击发送重置链接',
        '检查邮箱是否收到重置邮件'
      ],
      expectedResult: '用户收到密码重置邮件'
    },
    {
      id: '3',
      title: '测试用例创建功能',
      description: '验证用户能够创建新的测试用例',
      steps: [
        '点击创建测试用例按钮',
        '填写测试用例信息',
        '保存测试用例',
        '验证测试用例出现在列表中'
      ],
      expectedResult: '测试用例成功创建并显示在列表中'
    }
  ]

  useEffect(() => {
    let interval: number
    
    if (isPlaying && selectedGame) {
      interval = window.setInterval(() => {
        setTimer(prev => prev + 1)
      }, 1000)
    }
    
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isPlaying, selectedGame])

  const startGame = (game: Game) => {
    setSelectedGame(game)
    setIsPlaying(true)
    setTimer(0)
    setScore(0)
    setLevel(1)
    setAccuracy(100)
    setTestCases([...mockTestCases])
    setCurrentTestCaseIndex(0)
    setGameSession({
      gameId: game.id,
      score: 0,
      timeSpent: 0,
      accuracy: 100,
      level: 1,
      completed: false
    })
  }

  const restartGame = () => {
    if (selectedGame) {
      startGame(selectedGame)
    }
  }

  const completeTestCase = (success: boolean) => {
    if (!isPlaying || !selectedGame) return

    const newScore = score + (success ? 100 : 50)
    const newAccuracy = success ? accuracy : Math.max(0, accuracy - 10)
    const newLevel = Math.floor(newScore / 300) + 1
    
    setScore(newScore)
    setAccuracy(newAccuracy)
    setLevel(newLevel)
    
    // 更新游戏会话
    setGameSession(prev => prev ? {
      ...prev,
      score: newScore,
      accuracy: newAccuracy,
      level: newLevel,
      timeSpent: timer
    } : null)

    // 移动到下一个测试用例或结束游戏
    if (currentTestCaseIndex < testCases.length - 1) {
      setCurrentTestCaseIndex(prev => prev + 1)
    } else {
      endGame()
    }
  }

  const endGame = () => {
    setIsPlaying(false)
    if (gameSession) {
      setGameSession({
        ...gameSession,
        completed: true,
        timeSpent: timer
      })
      
      // 这里可以调用API保存游戏记录
      console.log('游戏结束，保存记录:', {
        ...gameSession,
        completed: true,
        timeSpent: timer
      })
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-success-600 bg-success-100'
      case 'medium': return 'text-warning-600 bg-warning-100'
      case 'hard': return 'text-danger-600 bg-danger-100'
      default: return 'text-secondary-600 bg-secondary-100'
    }
  }

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '简单'
      case 'medium': return '中等'
      case 'hard': return '困难'
      default: return '未知'
    }
  }

  if (isPlaying && selectedGame && testCases.length > 0) {
    const currentTestCase = testCases[currentTestCaseIndex]
    
    return (
      <div className="min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* 游戏头部信息 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${selectedGame.color} rounded-xl flex items-center justify-center`}>
                  {selectedGame.icon}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-secondary-900">{selectedGame.name}</h1>
                  <p className="text-secondary-600">{selectedGame.description}</p>
                </div>
              </div>
              
              <button
                onClick={restartGame}
                className="flex items-center space-x-2 px-4 py-2 bg-secondary-100 hover:bg-secondary-200 rounded-xl transition-colors"
              >
                <span>重新开始</span>
              </button>
            </div>
            
            {/* 游戏状态 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">{score}</div>
                <div className="text-sm text-secondary-600">分数</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning-600">{level}</div>
                <div className="text-sm text-secondary-600">等级</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success-600">{accuracy}%</div>
                <div className="text-sm text-secondary-600">准确率</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary-600">
                  {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
                </div>
                <div className="text-sm text-secondary-600">时间</div>
              </div>
            </div>
          </div>

          {/* 当前测试用例 */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-secondary-900">
                测试用例 {currentTestCaseIndex + 1} / {testCases.length}
              </h2>
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                第 {level} 级
              </span>
            </div>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                  {currentTestCase.title}
                </h3>
                <p className="text-secondary-600">{currentTestCase.description}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-secondary-900 mb-2">测试步骤：</h4>
                <ul className="space-y-2">
                  {currentTestCase.steps.map((step: string, index: number) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      <span className="text-secondary-700">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-medium text-secondary-900 mb-2">预期结果：</h4>
                <p className="text-secondary-600 bg-secondary-50 p-3 rounded-lg">
                  {currentTestCase.expectedResult}
                </p>
              </div>
            </div>
            
            {/* 操作按钮 */}
            <div className="flex space-x-4 mt-6">
              <button
                onClick={() => completeTestCase(true)}
                className="flex-1 bg-gradient-to-r from-success-500 to-green-500 text-white py-3 px-4 rounded-xl font-medium hover:from-success-600 hover:to-green-600 transition-all flex items-center justify-center space-x-2"
              >
                <CheckCircle className="w-5 h-5" />
                <span>测试通过</span>
              </button>
              
              <button
                onClick={() => completeTestCase(false)}
                className="flex-1 bg-gradient-to-r from-warning-500 to-orange-500 text-white py-3 px-4 rounded-xl font-medium hover:from-warning-600 hover:to-orange-600 transition-all flex items-center justify-center space-x-2"
              >
                <AlertTriangle className="w-5 h-5" />
                <span>测试失败</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (gameSession?.completed) {
    return (
      <div className="min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-secondary-200 shadow-sm text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-success-500 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-3xl font-bold text-secondary-900 mb-2">游戏完成！</h1>
            <p className="text-secondary-600 mb-6">恭喜你完成了{selectedGame?.name}</p>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">最终分数</span>
                <span className="text-2xl font-bold text-primary-600">{gameSession.score}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">用时</span>
                <span className="text-xl font-semibold text-secondary-900">
                  {Math.floor(gameSession.timeSpent / 60)}分{gameSession.timeSpent % 60}秒
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">准确率</span>
                <span className="text-xl font-semibold text-success-600">{gameSession.accuracy}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-secondary-600">达到等级</span>
                <span className="text-xl font-semibold text-warning-600">{gameSession.level}</span>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button
                onClick={restartGame}
                className="flex-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-3 px-4 rounded-xl font-medium hover:from-primary-600 hover:to-secondary-600 transition-all"
              >
                再玩一次
              </button>
              <button
                onClick={() => setGameSession(null)}
                className="flex-1 bg-secondary-100 text-secondary-700 py-3 px-4 rounded-xl font-medium hover:bg-secondary-200 transition-all"
              >
                选择其他游戏
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 页面头部 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-secondary-900 mb-4">游戏中心</h1>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
            通过游戏化的方式提升测试技能，在娱乐中学习，在挑战中成长
          </p>
        </div>

        {/* 游戏选择网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {games.map((game) => (
            <div 
              key={game.id}
              className={`${game.bgColor} rounded-2xl p-6 border border-transparent hover:border-${game.color.split('-')[1]}-300 transition-all duration-300 hover:shadow-lg cursor-pointer group`}
              onClick={() => startGame(game)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-16 h-16 bg-gradient-to-r ${game.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  {game.icon}
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(game.difficulty)}`}>
                  {getDifficultyText(game.difficulty)}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-secondary-900 mb-2">{game.name}</h3>
              <p className="text-secondary-600 mb-4">{game.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-secondary-500">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">约 {game.estimatedTime} 分钟</span>
                </div>
                
                <button className="flex items-center space-x-2 px-4 py-2 bg-white text-secondary-700 rounded-lg font-medium hover:bg-secondary-50 transition-colors">
                  <Play className="w-4 h-4" />
                  <span>开始游戏</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 游戏说明 */}
        <div className="mt-12 bg-primary-50/50 rounded-2xl p-8 border border-primary-200">
          <div className="flex items-center space-x-3 mb-4">
            <Star className="w-6 h-6 text-primary-600" />
            <h2 className="text-2xl font-bold text-primary-900">游戏规则说明</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-primary-800 mb-2">如何玩？</h3>
              <ul className="space-y-2 text-primary-700">
                <li>• 选择适合你水平的游戏模式</li>
                <li>• 按照测试用例步骤进行操作</li>
                <li>• 根据实际结果选择"通过"或"失败"</li>
                <li>• 完成所有测试用例获得最终分数</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-primary-800 mb-2">计分规则</h3>
              <ul className="space-y-2 text-primary-700">
                <li>• 测试通过：+100分</li>
                <li>• 测试失败：+50分</li>
                <li>• 准确率影响最终得分</li>
                <li>• 每300分提升一个等级</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GameCenter