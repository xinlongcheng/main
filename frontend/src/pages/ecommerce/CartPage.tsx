import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useCart } from '../../contexts/CartContext'
import { 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight,
  CheckCircle,
  X
} from 'lucide-react'

const CartPage: React.FC = () => {
  const { user } = useAuth()
  const { state, removeItem, updateQuantity, clearCart } = useCart()
  const { items } = state
  const navigate = useNavigate()
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set())

  // 如果没有登录，重定向到登录页面
  if (!user) {
    navigate('/login')
    return null
  }

  // 计算选中商品的总价
  const selectedTotal = Array.from(selectedItems).reduce((total, itemId) => {
    const item = items.find(item => item.id === itemId)
    return total + (item ? item.price * item.quantity : 0)
  }, 0)

  // 计算运费（满99元免运费）
  const shippingFee = selectedTotal >= 99 ? 0 : 10

  // 最终价格
  const finalTotal = selectedTotal + shippingFee

  // 全选/取消全选
  const toggleSelectAll = () => {
    if (selectedItems.size === items.length) {
      setSelectedItems(new Set())
    } else {
      setSelectedItems(new Set(items.map(item => item.id)))
    }
  }

  // 切换单个商品选择
  const toggleSelectItem = (itemId: string) => {
    const newSelected = new Set(selectedItems)
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId)
    } else {
      newSelected.add(itemId)
    }
    setSelectedItems(newSelected)
  }

  // 更新商品数量
  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(itemId)
    } else {
      updateQuantity(itemId, newQuantity)
    }
  }

  // 删除商品
  const handleRemoveItem = (itemId: string) => {
    removeItem(itemId)
    const newSelected = new Set(selectedItems)
    newSelected.delete(itemId)
    setSelectedItems(newSelected)
  }

  // 清空购物车
  const handleClearCart = () => {
    clearCart()
    setSelectedItems(new Set())
  }

  // 结算
  const handleCheckout = () => {
    if (selectedItems.size === 0) {
      alert('请选择要结算的商品')
      return
    }
    navigate('/ecommerce/checkout')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-secondary-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <ShoppingBag className="w-24 h-24 text-secondary-300 mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-secondary-900 mb-4">购物车为空</h1>
            <p className="text-secondary-600 mb-8">您的购物车还没有商品，快去挑选心仪的商品吧！</p>
            <Link 
              to="/ecommerce/products"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <span>去购物</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-secondary-900">购物车</h1>
          <p className="text-secondary-600 mt-2">共 {items.length} 件商品</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 商品列表 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="p-4 border-b border-secondary-200 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={selectedItems.size === items.length && items.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 text-primary-600 rounded"
                  />
                  <span className="text-sm font-medium text-secondary-700">
                    全选 ({selectedItems.size}/{items.length})
                  </span>
                </div>
                <button
                  onClick={handleClearCart}
                  className="text-sm text-danger-600 hover:text-danger-700 flex items-center space-x-1"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>清空购物车</span>
                </button>
              </div>

              <div className="divide-y divide-secondary-200">
                {items.map((item) => (
                  <div key={item.id} className="p-4 flex items-center space-x-4">
                    <input
                      type="checkbox"
                      checked={selectedItems.has(item.id)}
                      onChange={() => toggleSelectItem(item.id)}
                      className="w-4 h-4 text-primary-600 rounded"
                    />
                    
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-medium text-secondary-900 truncate">
                        {item.name}
                      </h3>
                      <p className="text-lg font-bold text-primary-600 mt-1">
                        ¥{item.price}
                      </p>
                      <p className="text-sm text-secondary-500 mt-1">
                        库存: {item.stock} 件
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 rounded-full border border-secondary-300 flex items-center justify-center disabled:opacity-50"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      
                      <span className="w-12 text-center font-medium">{item.quantity}</span>
                      
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="w-8 h-8 rounded-full border border-secondary-300 flex items-center justify-center disabled:opacity-50"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="text-lg font-bold text-secondary-900 min-w-[80px] text-right">
                      ¥{item.price * item.quantity}
                    </div>
                    
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="p-2 text-secondary-400 hover:text-danger-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 订单摘要 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h2 className="text-lg font-semibold text-secondary-900 mb-4">订单摘要</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between text-secondary-600">
                  <span>商品总价</span>
                  <span>¥{selectedTotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-secondary-600">
                  <span>运费</span>
                  <span>{shippingFee === 0 ? '免费' : `¥${shippingFee.toFixed(2)}`}</span>
                </div>
                
                {shippingFee > 0 && selectedTotal < 99 && (
                  <div className="text-sm text-success-600 bg-success-50 p-2 rounded">
                    <CheckCircle className="w-4 h-4 inline mr-1" />
                    再消费 ¥{(99 - selectedTotal).toFixed(2)} 即可免运费
                  </div>
                )}
                
                <div className="border-t border-secondary-200 pt-3">
                  <div className="flex justify-between text-lg font-bold text-secondary-900">
                    <span>总计</span>
                    <span>¥{finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleCheckout}
                disabled={selectedItems.size === 0}
                className="w-full btn-primary mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                去结算 ({selectedItems.size} 件商品)
              </button>
              
              <Link 
                to="/ecommerce/products"
                className="w-full btn-outline mt-3 text-center"
              >
                继续购物
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage