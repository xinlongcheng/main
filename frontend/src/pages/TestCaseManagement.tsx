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
  Upload
} from 'lucide-react'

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
}

interface TestCaseFilter {
  category: string
  priority: string
  status: string
  tags: string[]
  assignedTo: string
}

const TestCaseManagement: React.FC = () => {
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
  const [, setEditingTestCase] = useState<TestCase | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list')
  const [, setShowCreateModal] = useState(false)

  // 模拟测试用例数据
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
      title: '游戏分数计算验证',
      description: '验证游戏过程中分数计算的准确性',
      category: '游戏逻辑',
      priority: 'critical',
      status: 'active',
      steps: [
        '开始游戏',
        '完成测试用例',
        '验证分数计算公式',
        '检查排行榜更新'
      ],
      expectedResult: '分数计算准确，排行榜正确更新',
      tags: ['游戏', '分数', '逻辑'],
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
    },
    // 添加更多测试用例
    ...Array.from({ length: 15 }, (_, i) => ({
      id: `${i + 6}`,
      title: `测试用例 ${i + 6}`,
      description: `这是第 ${i + 6} 个测试用例的描述`,
      category: ['认证授权', '用户管理', '游戏逻辑', 'UI/UX', '性能测试'][i % 5],
      priority: ['low', 'medium', 'high', 'critical'][i % 4] as any,
      status: ['draft', 'active', 'completed', 'archived'][i % 4] as any,
      steps: [`步骤1`, `步骤2`, `步骤3`],
      expectedResult: '预期结果描述',
      tags: [`标签${i + 1}`, `标签${i + 2}`],
      createdBy: ['管理员', '测试员A', '测试员B', '开发员A'][i % 4],
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i + 1)),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i % 3)),
      lastExecuted: i % 3 === 0 ? new Date(Date.now() - 1000 * 60 * 60 * 24 * (i % 5)) : undefined,
      executionCount: i % 3,
      successRate: i % 3 === 0 ? 100 : 75,
      assignedTo: i % 2 === 0 ? ['测试员A', '测试员B', '测试员C'][i % 3] : undefined
    }))
  ]

  const categories = ['all', '认证授权', '用户管理', '游戏逻辑', 'UI/UX', '性能测试', '安全测试']
  const priorities = ['all', 'low', 'medium', 'high', 'critical']
  const statuses = ['all', 'draft', 'active', 'completed', 'archived']
  const assignedUsers = ['all', '测试员A', '测试员B', '测试员C', '未分配']
  const allTags = Array.from(new Set(mockTestCases.flatMap(tc => tc.tags)))

  useEffect(() => {
    // 模拟加载数据
    const loadTestCases = async () => {
      setIsLoading(true)
      await new Promise(resolve => setTimeout(resolve, 800))
      setTestCases(mockTestCases)
      setFilteredTestCases(mockTestCases)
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

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN')
  }

  const handleExecuteTestCase = (testCaseId: string) => {
    // 模拟执行测试用例
    const updatedTestCases = testCases.map(tc => {
      if (tc.id === testCaseId) {
        return {
          ...tc,
          lastExecuted: new Date(),
          executionCount: tc.executionCount + 1,
          successRate: Math.min(100, tc.successRate + (Math.random() > 0.2 ? 5 : -5))
        }
      }
      return tc
    })
    setTestCases(updatedTestCases)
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
            <p className="text-xl text-secondary-600">
              管理和执行游戏化测试用例
            </p>
          </div>
          
          <button 
            onClick={() => setShowCreateModal(true)}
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
                className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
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
            </div>
          </div>

          {/* 筛选器行 */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">分类</label>
              <select 
                value={filters.category}
                onChange={(e) => setFilters({...filters, category: e.target.value})}
                className="w-full border border-secondary-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? '全部分类' : cat}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">优先级</label>
              <select 
                value={filters.priority}
                onChange={(e) => setFilters({...filters, priority: e.target.value})}
                className="w-full border border-secondary-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {priorities.map(pri => (
                  <option key={pri} value={pri}>
                    {pri === 'all' ? '全部优先级' : pri}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">状态</label>
              <select 
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="w-full border border-secondary-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? '全部状态' : status}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">分配</label>
              <select 
                value={filters.assignedTo}
                onChange={(e) => setFilters({...filters, assignedTo: e.target.value})}
                className="w-full border border-secondary-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {assignedUsers.map(user => (
                  <option key={user} value={user}>
                    {user === 'all' ? '全部分配' : user}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">标签</label>
              <select 
                multiple
                value={filters.tags}
                onChange={(e) => {
                  const selected = Array.from(e.target.selectedOptions, option => option.value)
                  setFilters({...filters, tags: selected})
                }}
                className="w-full border border-secondary-300 rounded-xl px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent h-20"
              >
                {allTags.map(tag => (
                  <option key={tag} value={tag}>{tag}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 测试用例列表 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-secondary-200 shadow-sm overflow-hidden">
          {filteredTestCases.length === 0 ? (
            <div className="text-center py-12">
              <BarChart3 className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
              <p className="text-secondary-600">没有找到匹配的测试用例</p>
            </div>
          ) : (
            <div className="divide-y divide-secondary-100">
              {filteredTestCases.map((testCase) => (
                <div key={testCase.id} className="p-6 hover:bg-secondary-50 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                    <div className="flex-1">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold text-sm">TC</span>
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-secondary-900 truncate">
                              {testCase.title}
                            </h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(testCase.priority)}`}>
                              {testCase.priority}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(testCase.status)}`}>
                              {testCase.status}
                            </span>
                          </div>
                          
                          <p className="text-secondary-600 mb-3 line-clamp-2">
                            {testCase.description}
                          </p>
                          
                          <div className="flex flex-wrap items-center space-x-4 text-sm text-secondary-500">
                            <div className="flex items-center space-x-1">
                              <Tag className="w-4 h-4" />
                              <span>{testCase.category}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>{testCase.createdBy}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{formatDate(testCase.updatedAt)}</span>
                            </div>
                            {testCase.assignedTo && (
                              <div className="flex items-center space-x-1">
                                <Users className="w-4 h-4" />
                                <span>分配给: {testCase.assignedTo}</span>
                              </div>
                            )}
                            {testCase.lastExecuted && (
                              <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>最后执行: {formatDate(testCase.lastExecuted)}</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mt-3">
                            {testCase.tags.map(tag => (
                              <span key={tag} className="px-2 py-1 bg-secondary-100 text-secondary-700 rounded-md text-xs">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleExecuteTestCase(testCase.id)}
                        className="bg-success-500 text-white px-4 py-2 rounded-lg hover:bg-success-600 transition-colors flex items-center space-x-2"
                      >
                        <Play className="w-4 h-4" />
                        <span>执行</span>
                      </button>
                      
                      <button
                        onClick={() => setEditingTestCase(testCase)}
                        className="bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors flex items-center space-x-2"
                      >
                        <Edit3 className="w-4 h-4" />
                        <span>编辑</span>
                      </button>
                      
                      <button
                        onClick={() => handleDeleteTestCase(testCase.id)}
                        className="bg-danger-500 text-white px-4 py-2 rounded-lg hover:bg-danger-600 transition-colors flex items-center space-x-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>删除</span>
                      </button>
                    </div>
                  </div>
                  
                  {/* 执行统计 */}
                  {testCase.executionCount > 0 && (
                    <div className="mt-4 pt-4 border-t border-secondary-100">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4">
                          <span className="text-secondary-600">执行次数: {testCase.executionCount}</span>
                          <span className={`${
                            testCase.successRate >= 90 ? 'text-success-600' :
                            testCase.successRate >= 80 ? 'text-warning-600' : 'text-danger-600'
                          }`}>
                            成功率: {testCase.successRate}%
                          </span>
                        </div>
                        <div className="w-32 bg-secondary-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              testCase.successRate >= 90 ? 'bg-success-500' :
                              testCase.successRate >= 80 ? 'bg-warning-500' : 'bg-danger-500'
                            }`}
                            style={{ width: `${testCase.successRate}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 分页信息 */}
        <div className="flex items-center justify-between mt-6 text-sm text-secondary-600">
          <div>
            显示 {filteredTestCases.length} 个测试用例中的 {Math.min(filteredTestCases.length, 20)} 个
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 text-primary-600 hover:text-primary-700">
              <Download className="w-4 h-4" />
              <span>导出</span>
            </button>
            <button className="flex items-center space-x-2 text-primary-600 hover:text-primary-700">
              <Upload className="w-4 h-4" />
              <span>导入</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestCaseManagement