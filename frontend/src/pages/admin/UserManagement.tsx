import React, { useState, useEffect } from 'react'
import { Search, Plus, Edit, Trash2, Shield, User, Mail, Calendar } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import axios from 'axios'

interface User {
  id: string
  email: string
  username: string
  role: 'user' | 'admin'
  avatar?: string
  lastLogin?: string
  createdAt: string
}

interface UserListResponse {
  success: boolean
  users: User[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [error, setError] = useState('')
  
  const { user: currentUser } = useAuth()

  const fetchUsers = async (page = 1, search = '') => {
    try {
      setIsLoading(true)
      const response = await axios.get<UserListResponse>('/users', {
        params: { page, limit: 10, search }
      })
      
      if (response.data.success) {
        setUsers(response.data.users)
        setTotalPages(response.data.pagination.pages)
        setCurrentPage(response.data.pagination.page)
      }
    } catch (error: any) {
      setError(error.response?.data?.message || '获取用户列表失败')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (currentUser?.role === 'admin') {
      fetchUsers()
    }
  }, [currentUser])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchUsers(1, searchTerm)
  }

  const handlePageChange = (page: number) => {
    fetchUsers(page, searchTerm)
  }

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm('确定要删除这个用户吗？此操作不可撤销。')) {
      return
    }

    try {
      await axios.delete(`/users/${userId}`)
      fetchUsers(currentPage, searchTerm)
    } catch (error: any) {
      setError(error.response?.data?.message || '删除用户失败')
    }
  }

  const handleRoleChange = async (userId: string, newRole: 'user' | 'admin') => {
    try {
      await axios.put(`/users/${userId}/role`, { role: newRole })
      fetchUsers(currentPage, searchTerm)
    } catch (error: any) {
      setError(error.response?.data?.message || '更新用户角色失败')
    }
  }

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

  const formatDate = (dateString: string | undefined | null) => {
    if (!dateString) return '未知日期'
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-[calc(100vh-80px)] p-6">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">
            用户管理
          </h1>
          <p className="text-secondary-600">
            管理系统中的所有用户账户
          </p>
        </div>

        {/* 搜索和操作栏 */}
        <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <form onSubmit={handleSearch} className="flex-1 max-w-md">
              <div className="relative">
                <Search className="w-5 h-5 text-secondary-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="搜索用户邮箱或用户名..."
                  className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </form>
            
            <button className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-lg font-medium hover:from-primary-600 hover:to-secondary-600 transition-all flex items-center space-x-2">
              <Plus className="w-5 h-5" />
              <span>添加用户</span>
            </button>
          </div>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="bg-danger-50 border border-danger-200 rounded-xl p-4 mb-6">
            <p className="text-danger-700">{error}</p>
          </div>
        )}

        {/* 用户列表 */}
        <div className="bg-white rounded-xl shadow-sm border border-secondary-200 overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center">
              <LoadingSpinner size="lg" />
              <p className="mt-2 text-secondary-600">加载用户列表...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="p-8 text-center">
              <User className="w-12 h-12 text-secondary-400 mx-auto mb-4" />
              <p className="text-secondary-600">
                {searchTerm ? '没有找到匹配的用户' : '暂无用户数据'}
              </p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                        用户信息
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                        角色
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                        最后登录
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                        注册时间
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                        操作
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-secondary-200">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-secondary-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                              <User className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="font-medium text-secondary-900">
                                {user.username}
                              </div>
                              <div className="text-sm text-secondary-500 flex items-center">
                                <Mail className="w-3 h-3 mr-1" />
                                {user.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={user.role}
                            onChange={(e) => handleRoleChange(user.id, e.target.value as 'user' | 'admin')}
                            className="text-sm border border-secondary-300 rounded px-2 py-1 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          >
                            <option value="user">用户</option>
                            <option value="admin">管理员</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-sm text-secondary-500">
                          {user.lastLogin ? formatDate(user.lastLogin) : '从未登录'}
                        </td>
                        <td className="px-6 py-4 text-sm text-secondary-500">
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {user.createdAt ? formatDate(user.createdAt) : '未知日期'}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <button className="text-primary-600 hover:text-primary-700 p-1 rounded transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteUser(user.id)}
                              className="text-danger-600 hover:text-danger-700 p-1 rounded transition-colors"
                              disabled={user.id === currentUser?.id}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 分页 */}
              {totalPages > 1 && (
                <div className="px-6 py-4 border-t border-secondary-200">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-secondary-500">
                      第 {currentPage} 页，共 {totalPages} 页
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-3 py-1 border border-secondary-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary-50"
                      >
                        上一页
                      </button>
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 border border-secondary-300 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary-50"
                      >
                        下一页
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default UserManagement