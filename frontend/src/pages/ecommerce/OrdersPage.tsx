import React, { useState, useEffect } from 'react'
import { Package, Search, Filter, Calendar, ArrowRight } from 'lucide-react'
import EcommerceButton from '../../components/ui/EcommerceButton'
import EcommerceCard from '../../components/ui/EcommerceCard'
import OrderCard from '../../components/ui/OrderCard'

interface Order {
  id: string
  orderNumber: string
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  createdAt: string
  totalAmount: number
  items: Array<{
    id: string
    productId: string
    name: string
    price: number
    quantity: number
    image?: string
  }>
  shippingAddress: {
    name: string
    phone: string
    address: string
    city: string
    province: string
    postalCode: string
  }
  paymentMethod: string
}

const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([])
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [dateFilter, setDateFilter] = useState<string>('all')

  // 模拟订单数据
  useEffect(() => {
    const mockOrders: Order[] = [
      {
        id: '1',
        orderNumber: 'ORD20231215001',
        status: 'delivered',
        createdAt: '2023-12-15T10:30:00Z',
        totalAmount: 1197.00,
        items: [
          {
            id: '1',
            productId: 'p1',
            name: '高级测试工具包',
            price: 299.00,
            quantity: 2
          },
          {
            id: '2',
            productId: 'p2',
            name: '自动化测试框架',
            price: 599.00,
            quantity: 1
          }
        ],
        shippingAddress: {
          name: '张三',
          phone: '13800138000',
          address: '科技园路123号',
          city: '深圳市',
          province: '广东省',
          postalCode: '518000'
        },
        paymentMethod: 'credit_card'
      },
      {
        id: '2',
        orderNumber: 'ORD20231214001',
        status: 'shipped',
        createdAt: '2023-12-14T15:20:00Z',
        totalAmount: 899.00,
        items: [
          {
            id: '3',
            productId: 'p3',
            name: '性能测试套件',
            price: 899.00,
            quantity: 1
          }
        ],
        shippingAddress: {
          name: '张三',
          phone: '13800138000',
          address: '科技园路123号',
          city: '深圳市',
          province: '广东省',
          postalCode: '518000'
        },
        paymentMethod: 'alipay'
      },
      {
        id: '3',
        orderNumber: 'ORD20231213001',
        status: 'confirmed',
        createdAt: '2023-12-13T09:15:00Z',
        totalAmount: 299.00,
        items: [
          {
            id: '1',
            productId: 'p1',
            name: '高级测试工具包',
            price: 299.00,
            quantity: 1
          }
        ],
        shippingAddress: {
          name: '张三',
          phone: '13800138000',
          address: '科技园路123号',
          city: '深圳市',
          province: '广东省',
          postalCode: '518000'
        },
        paymentMethod: 'wechat_pay'
      },
      {
        id: '4',
        orderNumber: 'ORD20231212001',
        status: 'pending',
        createdAt: '2023-12-12T14:45:00Z',
        totalAmount: 1798.00,
        items: [
          {
            id: '1',
            productId: 'p1',
            name: '高级测试工具包',
            price: 299.00,
            quantity: 2
          },
          {
            id: '2',
            productId: 'p2',
            name: '自动化测试框架',
            price: 599.00,
            quantity: 2
          }
        ],
        shippingAddress: {
          name: '张三',
          phone: '13800138000',
          address: '科技园路123号',
          city: '深圳市',
          province: '广东省',
          postalCode: '518000'
        },
        paymentMethod: 'bank_transfer'
      },
      {
        id: '5',
        orderNumber: 'ORD20231211001',
        status: 'cancelled',
        createdAt: '2023-12-11T11:20:00Z',
        totalAmount: 599.00,
        items: [
          {
            id: '2',
            productId: 'p2',
            name: '自动化测试框架',
            price: 599.00,
            quantity: 1
          }
        ],
        shippingAddress: {
          name: '张三',
          phone: '13800138000',
          address: '科技园路123号',
          city: '深圳市',
          province: '广东省',
          postalCode: '518000'
        },
        paymentMethod: 'credit_card'
      }
    ]

    setTimeout(() => {
      setOrders(mockOrders)
      setFilteredOrders(mockOrders)
      setIsLoading(false)
    }, 800)
  }, [])

  // 过滤订单
  useEffect(() => {
    let filtered = orders

    // 搜索过滤
    if (searchTerm) {
      filtered = filtered.filter(order => 
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // 状态过滤
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter)
    }

    // 日期过滤
    if (dateFilter !== 'all') {
      const now = new Date()
      const filterDate = new Date()
      
      switch (dateFilter) {
        case '7days':
          filterDate.setDate(now.getDate() - 7)
          break
        case '30days':
          filterDate.setDate(now.getDate() - 30)
          break
        case '90days':
          filterDate.setDate(now.getDate() - 90)
          break
      }
      
      filtered = filtered.filter(order => new Date(order.createdAt) >= filterDate)
    }

    setFilteredOrders(filtered)
  }, [orders, searchTerm, statusFilter, dateFilter])

  const getStatusCount = (status: string) => {
    return orders.filter(order => status === 'all' || order.status === status).length
  }

  const handleViewOrderDetails = (orderId: string) => {
    // 这里可以跳转到订单详情页面
    alert(`查看订单详情: ${orderId}`)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-secondary-600">加载订单数据中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 flex items-center space-x-3">
            <Package className="w-8 h-8 text-primary-500" />
            <span>我的订单</span>
          </h1>
          <p className="text-secondary-600 mt-2">
            查看和管理您的所有订单
          </p>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <EcommerceCard className="text-center p-4">
            <div className="text-2xl font-bold text-secondary-900">{orders.length}</div>
            <div className="text-sm text-secondary-500">全部订单</div>
          </EcommerceCard>
          <EcommerceCard className="text-center p-4">
            <div className="text-2xl font-bold text-warning-600">{getStatusCount('pending')}</div>
            <div className="text-sm text-secondary-500">待处理</div>
          </EcommerceCard>
          <EcommerceCard className="text-center p-4">
            <div className="text-2xl font-bold text-info-600">{getStatusCount('confirmed')}</div>
            <div className="text-sm text-secondary-500">已确认</div>
          </EcommerceCard>
          <EcommerceCard className="text-center p-4">
            <div className="text-2xl font-bold text-primary-600">{getStatusCount('shipped')}</div>
            <div className="text-sm text-secondary-500">已发货</div>
          </EcommerceCard>
          <EcommerceCard className="text-center p-4">
            <div className="text-2xl font-bold text-success-600">{getStatusCount('delivered')}</div>
            <div className="text-sm text-secondary-500">已完成</div>
          </EcommerceCard>
        </div>

        {/* 搜索和过滤 */}
        <EcommerceCard className="p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 搜索框 */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary-400" />
              <input
                type="text"
                placeholder="搜索订单号或商品名称..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            {/* 状态过滤 */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="all">所有状态</option>
                <option value="pending">待处理</option>
                <option value="confirmed">已确认</option>
                <option value="shipped">已发货</option>
                <option value="delivered">已完成</option>
                <option value="cancelled">已取消</option>
              </select>
            </div>

            {/* 日期过滤 */}
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary-400" />
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="all">所有时间</option>
                <option value="7days">最近7天</option>
                <option value="30days">最近30天</option>
                <option value="90days">最近90天</option>
              </select>
            </div>
          </div>
        </EcommerceCard>

        {/* 订单列表 */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <EcommerceCard className="text-center py-16">
              <Package className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                没有找到符合条件的订单
              </h3>
              <p className="text-secondary-600 mb-6">
                尝试调整搜索条件或查看其他状态的订单
              </p>
              <EcommerceButton
                variant="primary"
                onClick={() => {
                  setSearchTerm('')
                  setStatusFilter('all')
                  setDateFilter('all')
                }}
              >
                重置筛选条件
              </EcommerceButton>
            </EcommerceCard>
          ) : (
            filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onViewDetails={() => handleViewOrderDetails(order.id)}
                onTrackOrder={() => alert(`跟踪物流: ${order.id}`)}
                onCancelOrder={() => {
                  if (window.confirm('确定要取消这个订单吗？')) {
                    alert(`取消订单: ${order.id}`)
                  }
                }}
              />
            ))
          )}
        </div>

        {/* 继续购物 */}
        {filteredOrders.length > 0 && (
          <div className="mt-8 text-center">
            <EcommerceButton
              variant="secondary"
              onClick={() => window.location.href = '/products'}
            >
              <div className="flex items-center space-x-2">
                <span>继续购物</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </EcommerceButton>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrdersPage