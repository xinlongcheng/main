import React, { useState, useEffect } from 'react'
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Play, 
  CheckCircle, 
  Clock,
  BarChart3,
  Tag,
  Users,
  Calendar,
  Download,
  Upload,
  AlertCircle,
  CheckSquare,
  XCircle
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

interface TestCase {
  id: string
  title: string
  description: string
  category: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'draft' | 'active' | 'completed' | 'archived'
  steps: string[]
  expectedResult: string
  actualResult?: string
  tags: string[]
  createdBy: string
  createdAt: Date
  updatedAt: Date
  lastExecuted?: Date
  executionCount: number
  successRate: number
  assignedTo?: string
  testResults?: Array<{
    executedBy: string
    result: 'passed' | 'failed' | 'blocked' | 'skipped'
    notes?: string
    executedAt: Date
  }>
}

interface TestCaseFilter {
  category: string
  priority: string
  status: string
  tags: string[]
  assignedTo: string
}

const TestCaseManagement: React.FC = () => {
  const { user } = useAuth()
  const [testCases, setTestCases] = useState<TestCase[]>([])
  const [filteredTestCases, setFilteredTestCases] = useState<TestCase[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<TestCaseFilter>({
    category: 'all',
    priority: 'all',
    status: 'all',
    tags: [],
    assignedTo: 'all'
  })
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')
  const [showExecuteModal, setShowExecuteModal] = useState(false)
  const [executingTestCase, setExecutingTestCase] = useState<TestCase | null>(null)
  const [executeResult, setExecuteResult] = useState<'passed' | 'failed' | 'blocked' | 'skipped'>('passed')
  const [executeNotes, setExecuteNotes] = useState('')

  // 获取测试用例数据
  const fetchTestCases = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/testcases', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setTestCases(data.testCases || [])
        setFilteredTestCases(data.testCases || [])
      } else {
        // 如果API调用失败，使用模拟数据
        console.error('获取测试用例失败，使用模拟数据')
        loadMockData()
      }
    } catch (error) {
      console.error('获取测试用例错误:', error)
      loadMockData()
    }
  }

  // 模拟数据
  const loadMockData = () => {
    const mockTestCases: TestCase[] = [
      {
        id: '1',
        title: '用户登录功能测试',
        description: '验证用户能够成功登录系统',
        category: '认证授权',
        priority: 'high',
        status: 'active',
        steps: [
          '打开登录页面',
          '输入有效用户名和密码',
          '点击登录按钮',
          '验证跳转到首页'
        ],
        expectedResult: '用户成功登录并跳转到首页',
        tags: ['登录', '认证', 'UI'],
        createdBy: '管理员',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-20'),
        lastExecuted: new Date('2024-01-25'),
        executionCount: 15,
        successRate: 93,
        assignedTo: '测试员A'
      },
      {
        id: '2',
        title: '用户注册流程验证',
        description: '验证新用户注册流程的完整性',
        category: '用户管理',
        priority: 'high',
        status: 'active',
        steps: [
          '访问注册页面',
          '填写所有必填字段',
          '提交注册表单',
          '验证邮箱确认链接'
        ],
        expectedResult: '用户成功注册并收到确认邮件',
        tags: ['注册', '用户', '邮件'],
        createdBy: '管理员',
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-18'),
        lastExecuted: new Date('2024-01-24'),
        executionCount: 12,
        successRate: 92,
        assignedTo: '测试员B'
      },
      {
        id: '3',
        title: '密码重置功能测试',
        description: '验证用户忘记密码时的重置流程',
        category: '认证授权',
        priority: 'medium',
        status: 'completed',
        steps: [
          '点击"忘记密码"链接',
          '输入注册邮箱',
          '点击发送重置链接',
          '验证重置邮件内容'
        ],
        expectedResult: '用户收到密码重置邮件并能成功重置密码',
        tags: ['密码', '重置', '邮件'],
        createdBy: '测试员C',
        createdAt: new Date('2024-01-05'),
        updatedAt: new Date('2024-01-22'),
        lastExecuted: new Date('2024-01-23'),
        executionCount: 8,
        successRate: 100,
        assignedTo: '测试员A'
      },
      {
        id: '4',
        title: '商城订单计算验证',
        description: '验证下单过程中的订单数量',
        category: '订单逻辑',
        priority: 'critical',
        status: 'active',
        steps: [
          '开始下单',
          '完成测试用例',
          '验证订单数量',
          '检查排行榜更新'
        ],
        expectedResult: '分数计算准确，排行榜正确更新',
        tags: ['订单', '分数', '逻辑'],
        createdBy: '开发员A',
        createdAt: new Date('2024-01-12'),
        updatedAt: new Date('2024-01-21'),
        executionCount: 0,
        successRate: 0
      },
      {
        id: '5',
        title: '响应式布局测试',
        description: '验证网站在不同设备上的显示效果',
        category: 'UI/UX',
        priority: 'medium',
        status: 'draft',
        steps: [
          '在桌面设备上测试',
          '在平板设备上测试',
          '在手机设备上测试',
          '验证布局适配性'
        ],
        expectedResult: '网站在所有设备上正常显示',
        tags: ['响应式', 'UI', '移动端'],
        createdBy: '设计师A',
        createdAt: new Date('2024-01-08'),
        updatedAt: new Date('2024-01-08'),
        executionCount: 0,
        successRate: 0
      }
    ]
    
    setTestCases(mockTestCases)
    setFilteredTestCases(mockTestCases)
  }

  useEffect(() => {
    const loadTestCases = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 800))
      await fetchTestCases()
      setIsLoading(false)
    }
    
    loadTestCases()
  }, [])

  useEffect(() => {
    // 过滤测试用例
    let filtered = [...testCases]
    
    // 搜索过滤
    if (searchQuery) {
      filtered = filtered.filter(tc => 
        tc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tc.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    // 分类过滤
    if (filters.category !== 'all') {
      filtered = filtered.filter(tc => tc.category === filters.category)
    }
    
    // 优先级过滤
    if (filters.priority !== 'all') {
      filtered = filtered.filter(tc => tc.priority === filters.priority)
    }
    
    // 状态过滤
    if (filters.status !== 'all') {
      filtered = filtered.filter(tc => tc.status === filters.status)
    }
    
    // 标签过滤
    if (filters.tags.length > 0) {
      filtered = filtered.filter(tc => 
        filters.tags.some(tag => tc.tags.includes(tag))
      )
    }
    
    // 分配过滤
    if (filters.assignedTo !== 'all') {
      if (filters.assignedTo === '未分配') {
        filtered = filtered.filter(tc => !tc.assignedTo)
      } else {
        filtered = filtered.filter(tc => tc.assignedTo === filters.assignedTo)
      }
    }
    
    setFilteredTestCases(filtered)
  }, [searchQuery, filters, testCases])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-danger-100 text-danger-700 border-danger-200'
      case 'high': return 'bg-warning-100 text-warning-700 border-warning-200'
      case 'medium': return 'bg-primary-100 text-primary-700 border-primary-200'
      case 'low': return 'bg-success-100 text-success-700 border-success-200'
      default: return 'bg-secondary-100 text-secondary-700 border-secondary-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success-100 text-success-700'
      case 'completed': return 'bg-primary-100 text-primary-700'
      case 'draft': return 'bg-warning-100 text-warning-700'
      case 'archived': return 'bg-secondary-100 text-secondary-700'
      default: return 'bg-secondary-100 text-secondary-700'
    }
  }

  const formatDate = (date: Date | string | undefined | null) => {
    if (!date) return '从未执行';
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    if (isNaN(dateObj.getTime())) return '无效日期';
    return dateObj.toLocaleDateString('zh-CN');
  }

  const handleExecuteTestCase = (testCase: TestCase) => {
    setExecutingTestCase(testCase)
    setShowExecuteModal(true)
  }

  const submitTestResult = async () => {
    if (!executingTestCase) return

    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost:5000/api/testcases/${executingTestCase.id}/results`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          result: executeResult,
          notes: executeNotes
        })
      })

      if (response.ok) {
        // 刷新测试用例列表
        await fetchTestCases()
        setShowExecuteModal(false)
        setExecutingTestCase(null)
        setExecuteResult('passed')
        setExecuteNotes('')
      } else {
        // 如果API调用失败，使用本地更新
        const updatedTestCases = testCases.map(tc => {
          if (tc.id === executingTestCase.id) {
            return {
              ...tc,
              lastExecuted: new Date(),
              executionCount: tc.executionCount + 1,
              successRate: Math.min(100, tc.successRate + (executeResult === 'passed' ? 5 : -5)),
              testResults: [
                ...(tc.testResults || []),
                {
                  executedBy: user?.username || '当前用户',
                  result: executeResult,
                  notes: executeNotes,
                  executedAt: new Date()
                }
              ]
            }
          }
          return tc
        })
        setTestCases(updatedTestCases)
        setShowExecuteModal(false)
        setExecutingTestCase(null)
        setExecuteResult('passed')
        setExecuteNotes('')
      }
    } catch (error) {
      console.error('提交测试结果错误:', error)
      // 使用本地更新
      const updatedTestCases = testCases.map(tc => {
        if (tc.id === executingTestCase.id) {
          return {
            ...tc,
            lastExecuted: new Date(),
            executionCount: tc.executionCount + 1,
            successRate: Math.min(100, tc.successRate + (executeResult === 'passed' ? 5 : -5)),
            testResults: [
              ...(tc.testResults || []),
              {
                executedBy: user?.username || '当前用户',
                result: executeResult,
                notes: executeNotes,
                executedAt: new Date()
              }
            ]
          }
        }
        return tc
      })
      setTestCases(updatedTestCases)
      setShowExecuteModal(false)
      setExecutingTestCase(null)
      setExecuteResult('passed')
      setExecuteNotes('')
    }
  }

  const getResultIcon = (result: string) => {
    switch (result) {
      case 'passed': return <CheckSquare className="w-4 h-4 text-success-500" />
      case 'failed': return <XCircle className="w-4 h-4 text-danger-500" />
      case 'blocked': return <AlertCircle className="w-4 h-4 text-warning-500" />
      case 'skipped': return <Clock className="w-4 h-4 text-secondary-500" />
      default: return <AlertCircle className="w-4 h-4 text-secondary-500" />
    }
  }

  const getResultColor = (result: string) => {
    switch (result) {
      case 'passed': return 'text-success-600 bg-success-50'
      case 'failed': return 'text-danger-600 bg-danger-50'
      case 'blocked': return 'text-warning-600 bg-warning-50'
      case 'skipped': return 'text-secondary-600 bg-secondary-50'
      default: return 'text-secondary-600 bg-secondary-50'
    }
  }

  const handleDeleteTestCase = (testCaseId: string) => {
    if (window.confirm('确定要删除这个测试用例吗？')) {
      setTestCases(testCases.filter(tc => tc.id !== testCaseId))
    }
  }

  const stats = {
    total: testCases.length,
    active: testCases.filter(tc => tc.status === 'active').length,
    completed: testCases.filter(tc => tc.status === 'completed').length,
    draft: testCases.filter(tc => tc.status === 'draft').length
  }

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-white animate-pulse" />
          </div>
          <p className="text-secondary-600">加载测试用例数据中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 页面头部 */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-secondary-900 mb-2">测试用例管理</h1>
            <p className="text-xl text-secondary-600">管理和执行商城化测试用例</p>
          </div>
          
          <button 
            onClick={() => console.log('创建新测试用例')}
            className="mt-4 lg:mt-0 bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-xl font-medium hover:from-primary-600 hover:to-secondary-600 transition-all flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>新建测试用例</span>
          </button>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary-600">总测试用例</p>
                <p className="text-3xl font-bold text-secondary-900">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary-600">活跃用例</p>
                <p className="text-3xl font-bold text-success-600">{stats.active}</p>
              </div>
              <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-success-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary-600">已完成</p>
                <p className="text-3xl font-bold text-primary-600">{stats.completed}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-primary-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-secondary-600">草稿</p>
                <p className="text-3xl font-bold text-warning-600">{stats.draft}</p>
              </div>
              <div className="w-12 h-12 bg-warning-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-warning-600" />
              </div>
            </div>
          </div>
        </div>

        {/* 搜索和筛选 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* 搜索框 */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索测试用例..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-secondary-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            {/* 视图切换 */}
            <div className="flex items-center space-x-4">
              <div className="flex bg-secondary-100 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-2 rounded-lg transition-all ${
                    viewMode === 'list' 
                      ? 'bg-white text-secondary-900 shadow-sm' 
                      : 'text-secondary-600'
                  }`}
                >
                  列表视图
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-2 rounded-lg transition-all ${
                    viewMode === 'grid' 
                      ? 'bg-white text-secondary-900 shadow-sm' 
                      : 'text-secondary-600'
                  }`}
                >
                  网格视图
                </button>
              </div>
              
              <button className="p-2 text-secondary-600 hover:text-secondary-900 transition-colors">
                <Download className="w-5 h-5" />
              </button>
              <button className="p-2 text-secondary-600 hover:text-secondary-900 transition-colors">
                <Upload className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* 筛选器 */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-4">
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="p-3 border border-secondary-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">所有分类</option>
              <option value="认证授权">认证授权</option>
              <option value="用户管理">用户管理</option>
              <option value="游戏逻辑">游戏逻辑</option>
              <option value="UI/UX">UI/UX</option>
              <option value="性能测试">性能测试</option>
            </select>
            
            <select
              value={filters.priority}
              onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
              className="p-3 border border-secondary-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">所有优先级</option>
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
              <option value="critical">严重</option>
            </select>
            
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="p-3 border border-secondary-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">所有状态</option>
              <option value="draft">草稿</option>
              <option value="active">活跃</option>
              <option value="completed">已完成</option>
              <option value="archived">已归档</option>
            </select>
            
            <select
              value={filters.assignedTo}
              onChange={(e) => setFilters({ ...filters, assignedTo: e.target.value })}
              className="p-3 border border-secondary-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">所有负责人</option>
              <option value="测试员A">测试员A</option>
              <option value="测试员B">测试员B</option>
              <option value="测试员C">测试员C</option>
              <option value="未分配">未分配</option>
            </select>
            
            <div className="flex space-x-2">
              <button className="px-4 py-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors">
                应用筛选
              </button>
              <button 
                onClick={() => setFilters({
                  category: 'all',
                  priority: 'all',
                  status: 'all',
                  tags: [],
                  assignedTo: 'all'
                })}
                className="px-4 py-3 border border-secondary-300 text-secondary-700 rounded-xl hover:bg-secondary-50 transition-colors"
              >
                重置
              </button>
            </div>
          </div>
        </div>

        {/* 测试用例列表 */}
        <div className="space-y-4">
          {filteredTestCases.map((testCase) => (
            <div key={testCase.id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-secondary-900">{testCase.title}</h3>
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(testCase.priority)}`}>
                        {testCase.priority === 'critical' ? '严重' :
                         testCase.priority === 'high' ? '高' :
                         testCase.priority === 'medium' ? '中' : '低'}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(testCase.status)}`}>
                        {testCase.status === 'active' ? '活跃' :
                         testCase.status === 'completed' ? '已完成' :
                         testCase.status === 'draft' ? '草稿' : '已归档'}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-secondary-600 mb-4">{testCase.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <div className="flex items-center space-x-1 text-sm text-secondary-600">
                      <Tag className="w-4 h-4" />
                      <span>{testCase.category}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-secondary-600">
                      <Users className="w-4 h-4" />
                      <span>{testCase.assignedTo || '未分配'}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-secondary-600">
                      <Calendar className="w-4 h-4" />
                      <span>{testCase.createdAt ? formatDate(testCase.createdAt) : '未知日期'}</span>
                    </div>
                    {testCase.lastExecuted && (
                      <div className="flex items-center space-x-1 text-sm text-secondary-600">
                        <Clock className="w-4 h-4" />
                        <span>最后执行: {testCase.lastExecuted ? formatDate(testCase.lastExecuted) : '从未执行'}</span>
                      </div>
                    )}
                  </div>
                  
                  {/* 标签 */}
                  {testCase.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {testCase.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-secondary-100 text-secondary-700 rounded text-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {/* 执行历史 */}
                  {testCase.testResults && testCase.testResults.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-secondary-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-secondary-700">执行历史</span>
                        <span className="text-sm text-secondary-600">
                          执行次数: {testCase.executionCount} | 
                          成功率: {testCase.successRate}%
                        </span>
                      </div>
                      <div className="space-y-2">
                        {testCase.testResults.slice(-3).map((result, index) => (
                          <div key={index} className="flex items-center justify-between text-sm">
                            <div className="flex items-center space-x-2">
                              {getResultIcon(result.result)}
                              <span className={`px-2 py-1 rounded ${getResultColor(result.result)}`}>
                                {result.result === 'passed' ? '通过' : 
                                 result.result === 'failed' ? '失败' : 
                                 result.result === 'blocked' ? '阻塞' : '跳过'}
                              </span>
                              <span className="text-secondary-600">
                                {result.executedBy} - {new Date(result.executedAt).toLocaleDateString('zh-CN')}
                              </span>
                            </div>
                            {result.notes && (
                              <span className="text-secondary-500 truncate max-w-xs" title={result.notes}>
                                {result.notes}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                      <div className="w-full bg-secondary-200 rounded-full h-2 mt-2">
                        <div 
                          className={`h-2 rounded-full ${
                            testCase.successRate >= 90 ? 'bg-success-500' :
                            testCase.successRate >= 80 ? 'bg-warning-500' : 'bg-danger-500'
                          }`}
                          style={{ width: `${testCase.successRate}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-2 mt-4 lg:mt-0 lg:ml-4">
                  <button
                    onClick={() => handleExecuteTestCase(testCase)}
                    className="bg-success-500 text-white px-4 py-2 rounded-lg hover:bg-success-600 transition-colors flex items-center space-x-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>执行</span>
                  </button>
                  <button className="p-2 text-secondary-600 hover:text-secondary-900 transition-colors">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteTestCase(testCase.id)}
                    className="p-2 text-secondary-600 hover:text-danger-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {filteredTestCases.length === 0 && !isLoading && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-secondary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-secondary-400" />
              </div>
              <p className="text-secondary-600">没有找到匹配的测试用例</p>
            </div>
          )}
        </div>
      </div>

      {/* 执行测试用例模态框 */}
      {showExecuteModal && executingTestCase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-secondary-900 mb-4">
              执行测试用例：{executingTestCase.title}
            </h3>
            
            <div className="space-y-4">
              {/* 测试步骤 */}
              <div>
                <h4 className="font-medium text-secondary-700 mb-2">测试步骤：</h4>
                <ol className="list-decimal list-inside space-y-1 text-sm text-secondary-600">
                  {executingTestCase.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>
              
              {/* 预期结果 */}
              <div>
                <h4 className="font-medium text-secondary-700 mb-2">预期结果：</h4>
                <p className="text-sm text-secondary-600">{executingTestCase.expectedResult}</p>
              </div>
              
              {/* 执行结果选择 */}
              <div>
                <h4 className="font-medium text-secondary-700 mb-2">执行结果：</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setExecuteResult('passed')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      executeResult === 'passed' 
                        ? 'border-success-500 bg-success-50 text-success-700' 
                        : 'border-secondary-300 text-secondary-600'
                    }`}
                  >
                    <CheckSquare className="w-5 h-5 mx-auto mb-1" />
                    <span className="text-sm font-medium">通过</span>
                  </button>
                  <button
                    onClick={() => setExecuteResult('failed')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      executeResult === 'failed' 
                        ? 'border-danger-500 bg-danger-50 text-danger-700' 
                        : 'border-secondary-300 text-secondary-600'
                    }`}
                  >
                    <XCircle className="w-5 h-5 mx-auto mb-1" />
                    <span className="text-sm font-medium">失败</span>
                  </button>
                  <button
                    onClick={() => setExecuteResult('blocked')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      executeResult === 'blocked' 
                        ? 'border-warning-500 bg-warning-50 text-warning-700' 
                        : 'border-secondary-300 text-secondary-600'
                    }`}
                  >
                    <AlertCircle className="w-5 h-5 mx-auto mb-1" />
                    <span className="text-sm font-medium">阻塞</span>
                  </button>
                  <button
                    onClick={() => setExecuteResult('skipped')}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      executeResult === 'skipped' 
                        ? 'border-secondary-500 bg-secondary-50 text-secondary-700' 
                        : 'border-secondary-300 text-secondary-600'
                    }`}
                  >
                    <Clock className="w-5 h-5 mx-auto mb-1" />
                    <span className="text-sm font-medium">跳过</span>
                  </button>
                </div>
              </div>
              
              {/* 执行备注 */}
              <div>
                <h4 className="font-medium text-secondary-700 mb-2">执行备注：</h4>
                <textarea
                  value={executeNotes}
                  onChange={(e) => setExecuteNotes(e.target.value)}
                  placeholder="请输入执行过程中的备注信息..."
                  className="w-full p-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows={3}
                />
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowExecuteModal(false)
                  setExecutingTestCase(null)
                  setExecuteResult('passed')
                  setExecuteNotes('')
                }}
                className="flex-1 px-4 py-2 border border-secondary-300 text-secondary-700 rounded-lg hover:bg-secondary-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={submitTestResult}
                className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                提交结果
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TestCaseManagement