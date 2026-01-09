import React from 'react'
import { Package, Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import EcommerceCard from './EcommerceCard'

interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
}

interface Order {
  id: string
  orderNumber: string
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  createdAt: string
  totalAmount: number
  items: OrderItem[]
  shippingAddress: {
    name: string
    phone: string
    address: string
    city: string
    postalCode: string
  }
}

interface OrderCardProps {
  order: Order
  onViewDetails?: (orderId: string) => void
  onTrackOrder?: (orderId: string) => void
  onCancelOrder?: (orderId: string) => void
}

const OrderCard: React.FC<OrderCardProps> = ({
  order,
  onViewDetails,
  onTrackOrder,
  onCancelOrder
}) => {
  const getStatusConfig = (status: string) => {
    const configs = {
      pending: { 
        icon: Clock, 
        color: 'text-warning-500', 
        bgColor: 'bg-warning-50',
        label: '待处理'
      },
      confirmed: { 
        icon: Package, 
        color: 'text-primary-500', 
        bgColor: 'bg-primary-50',
        label: '已确认'
      },
      shipped: { 
        icon: Truck, 
        color: 'text-info-500', 
        bgColor: 'bg-info-50',
        label: '已发货'
      },
      delivered: { 
        icon: CheckCircle, 
        color: 'text-success-500', 
        bgColor: 'bg-success-50',
        label: '已送达'
      },
      cancelled: { 
        icon: AlertCircle, 
        color: 'text-danger-500', 
        bgColor: 'bg-danger-50',
        label: '已取消'
      }
    }
    return configs[status as keyof typeof configs] || configs.pending
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const StatusIcon = getStatusConfig(order.status).icon
  const statusConfig = getStatusConfig(order.status)

  return (
    <EcommerceCard hoverEffect={true} shadow="sm" border={true}>
      {/* 订单头部 */}
      <div className="flex items-center justify-between p-6 border-b border-secondary-100">
        <div className="flex items-center space-x-4">
          <div className={`p-2 rounded-lg ${statusConfig.bgColor}`}>
            <StatusIcon className={`w-5 h-5 ${statusConfig.color}`} />
          </div>
          <div>
            <h3 className="font-semibold text-secondary-900">
              订单号: {order.orderNumber}
            </h3>
            <p className="text-sm text-secondary-500">
              {formatDate(order.createdAt)}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig.bgColor} ${statusConfig.color}`}>
            {statusConfig.label}
          </span>
          <span className="text-lg font-bold text-primary-600">
            ¥{order.totalAmount.toFixed(2)}
          </span>
        </div>
      </div>

      {/* 订单商品 */}
      <div className="p-6">
        <div className="space-y-3 mb-4">
          {order.items.slice(0, 3).map((item) => (
            <div key={item.id} className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg flex items-center justify-center">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <div className="text-lg text-secondary-400">📦</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-secondary-900 truncate">
                  {item.name}
                </h4>
                <div className="flex items-center space-x-2 text-sm text-secondary-500">
                  <span>¥{item.price.toFixed(2)}</span>
                  <span>×</span>
                  <span>{item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
          
          {order.items.length > 3 && (
            <div className="text-center text-sm text-secondary-500">
              还有 {order.items.length - 3} 件商品...
            </div>
          )}
        </div>

        {/* 收货地址 */}
        <div className="bg-secondary-50 rounded-lg p-3 mb-4">
          <h5 className="font-medium text-secondary-900 mb-1">收货地址</h5>
          <p className="text-sm text-secondary-600">
            {order.shippingAddress.name} | {order.shippingAddress.phone}
          </p>
          <p className="text-sm text-secondary-600">
            {order.shippingAddress.address}, {order.shippingAddress.city} {order.shippingAddress.postalCode}
          </p>
        </div>

        {/* 操作按钮 */}
        <div className="flex items-center justify-end space-x-3">
          <button
            onClick={() => onViewDetails?.(order.id)}
            className="px-4 py-2 text-primary-600 hover:bg-primary-50 rounded-lg font-medium transition-colors"
          >
            查看详情
          </button>
          
          {order.status === 'shipped' && (
            <button
              onClick={() => onTrackOrder?.(order.id)}
              className="px-4 py-2 text-info-600 hover:bg-info-50 rounded-lg font-medium transition-colors"
            >
            跟踪物流
            </button>
          )}
          
          {(order.status === 'pending' || order.status === 'confirmed') && (
            <button
              onClick={() => onCancelOrder?.(order.id)}
              className="px-4 py-2 text-danger-600 hover:bg-danger-50 rounded-lg font-medium transition-colors"
            >
              取消订单
            </button>
          )}
        </div>
      </div>
    </EcommerceCard>
  )
}

export default OrderCard