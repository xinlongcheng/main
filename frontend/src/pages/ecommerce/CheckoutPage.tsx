import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useCart } from '../../contexts/CartContext'
import PaymentForm from '../../components/ui/PaymentForm'
import { 
  CreditCard, 
  MapPin, 
  Package, 
  CheckCircle, 
  ArrowLeft,
  Truck,
  ShieldCheck
} from 'lucide-react'

interface Address {
  id: string
  name: string
  phone: string
  province: string
  city: string
  district: string
  detail: string
  isDefault: boolean
}

const CheckoutPage: React.FC = () => {
  const { user } = useAuth()
  const { state, clearCart } = useCart()
  const { items } = state
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedAddress, setSelectedAddress] = useState<string>('')
  const [paymentMethod, setPaymentMethod] = useState<string>('credit_card')
  const [isProcessing, setIsProcessing] = useState(false)

  // 如果没有登录，重定向到登录页面
  if (!user) {
    navigate('/login')
    return null
  }

  // 如果没有商品，重定向到购物车
  if (items.length === 0) {
    navigate('/ecommerce/cart')
    return null
  }

  // 模拟地址数据
  const addresses: Address[] = [
    {
      id: '1',
      name: '张三',
      phone: '138****8888',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '建国门外大街1号国贸大厦A座',
      isDefault: true
    },
    {
      id: '2',
      name: '张三',
      phone: '138****8888',
      province: '上海市',
      city: '上海市',
      district: '浦东新区',
      detail: '陆家嘴环路1000号',
      isDefault: false
    }
  ]

  // 计算总价
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shippingFee = subtotal >= 99 ? 0 : 10
  const total = subtotal + shippingFee

  // 处理下一步
  const handleNextStep = () => {
    if (currentStep === 1 && !selectedAddress) {
      alert('请选择收货地址')
      return
    }
    setCurrentStep(currentStep + 1)
  }

  // 处理上一步
  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  // 处理支付
  const handlePayment = async () => {
    setIsProcessing(true)
    
    // 模拟支付处理
    setTimeout(() => {
      setIsProcessing(false)
      setCurrentStep(3)
      
      // 清空购物车
      clearCart()
    }, 2000)
  }

  // 返回购物车
  const handleBackToCart = () => {
    navigate('/ecommerce/cart')
  }

  // 继续购物
  const handleContinueShopping = () => {
    navigate('/ecommerce/products')
  }

  return (
    <div className="min-h-screen bg-secondary-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 页面标题 */}
        <div className="mb-8">
          <button 
            onClick={handleBackToCart}
            className="flex items-center space-x-2 text-secondary-600 hover:text-primary-600 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回购物车</span>
          </button>
          <h1 className="text-3xl font-bold text-secondary-900">结算</h1>
        </div>

        {/* 步骤指示器 */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {[
              { number: 1, label: '收货地址', icon: MapPin },
              { number: 2, label: '支付方式', icon: CreditCard },
              { number: 3, label: '订单确认', icon: CheckCircle }
            ].map((step) => (
              <div key={step.number} className="flex items-center space-x-2">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  currentStep >= step.number 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-secondary-200 text-secondary-600'
                }`}>
                  <step.icon className="w-4 h-4" />
                </div>
                <span className={`font-medium ${
                  currentStep >= step.number ? 'text-primary-600' : 'text-secondary-600'
                }`}>
                  {step.label}
                </span>
                {step.number < 3 && (
                  <div className="w-16 h-px bg-secondary-200 ml-2"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 主要内容区域 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 步骤1: 收货地址 */}
            {currentStep === 1 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-secondary-900 mb-4">选择收货地址</h2>
                
                <div className="space-y-4">
                  {addresses.map((address) => (
                    <div 
                      key={address.id}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                        selectedAddress === address.id 
                          ? 'border-primary-500 bg-primary-50' 
                          : 'border-secondary-200 hover:border-secondary-300'
                      }`}
                      onClick={() => setSelectedAddress(address.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="font-medium text-secondary-900">{address.name}</span>
                            <span className="text-secondary-600">{address.phone}</span>
                            {address.isDefault && (
                              <span className="text-xs bg-primary-100 text-primary-600 px-2 py-1 rounded">
                                默认
                              </span>
                            )}
                          </div>
                          <p className="text-secondary-600">
                            {address.province}{address.city}{address.district}{address.detail}
                          </p>
                        </div>
                        {selectedAddress === address.id && (
                          <CheckCircle className="w-5 h-5 text-primary-600" />
                        )}
                      </div>
                    </div>
                  ))}
                  
                  <button className="w-full border-2 border-dashed border-secondary-300 rounded-lg p-4 text-secondary-600 hover:text-primary-600 hover:border-primary-500 transition-colors">
                    + 添加新地址
                  </button>
                </div>
              </div>
            )}

            {/* 步骤2: 支付方式 */}
            {currentStep === 2 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-secondary-900 mb-4">选择支付方式</h2>
                
                <div className="space-y-4">
                  {[
                    { id: 'credit_card', label: '信用卡/借记卡', icon: CreditCard },
                    { id: 'alipay', label: '支付宝', icon: '💰' },
                    { id: 'wechat', label: '微信支付', icon: '💬' },
                    { id: 'bank_transfer', label: '银行转账', icon: '🏦' }
                  ].map((method) => (
                    <div 
                      key={method.id}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                        paymentMethod === method.id 
                          ? 'border-primary-500 bg-primary-50' 
                          : 'border-secondary-200 hover:border-secondary-300'
                      }`}
                      onClick={() => setPaymentMethod(method.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-lg">{typeof method.icon === 'string' ? method.icon : <method.icon className="w-4 h-4" />}</span>
                          <span className="font-medium text-secondary-900">{method.label}</span>
                        </div>
                        {paymentMethod === method.id && (
                          <CheckCircle className="w-5 h-5 text-primary-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* 支付表单 */}
                {paymentMethod === 'credit_card' && (
                  <div className="mt-6 pt-6 border-t border-secondary-200">
                    <PaymentForm onSubmit={handlePayment} isProcessing={isProcessing} />
                  </div>
                )}
              </div>
            )}

            {/* 步骤3: 订单确认 */}
            {currentStep === 3 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-success-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-secondary-900 mb-2">支付成功！</h2>
                  <p className="text-secondary-600 mb-6">
                    您的订单已成功支付，我们将尽快为您安排发货。
                  </p>
                  
                  <div className="flex space-x-4 justify-center">
                    <button 
                      onClick={handleContinueShopping}
                      className="btn-primary"
                    >
                      继续购物
                    </button>
                    <button 
                      onClick={() => navigate('/ecommerce/orders')}
                      className="btn-outline"
                    >
                      查看订单
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 订单摘要 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h2 className="text-lg font-semibold text-secondary-900 mb-4">订单摘要</h2>
              
              {/* 商品列表 */}
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-secondary-900 truncate">
                        {item.name}
                      </h4>
                      <p className="text-sm text-secondary-600">
                        ¥{item.price} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-secondary-900">
                      ¥{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* 价格明细 */}
              <div className="space-y-2 border-t border-secondary-200 pt-4">
                <div className="flex justify-between text-secondary-600">
                  <span>商品总价</span>
                  <span>¥{subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-secondary-600">
                  <span>运费</span>
                  <span>{shippingFee === 0 ? '免费' : `¥${shippingFee.toFixed(2)}`}</span>
                </div>
                
                <div className="border-t border-secondary-200 pt-2">
                  <div className="flex justify-between text-lg font-bold text-secondary-900">
                    <span>总计</span>
                    <span>¥{total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              {/* 服务保障 */}
              <div className="mt-4 space-y-2 text-sm text-secondary-600">
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4" />
                  <span>48小时内发货</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>正品保障</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Package className="w-4 h-4" />
                  <span>7天无理由退货</span>
                </div>
              </div>
              
              {/* 步骤按钮 */}
              {currentStep < 3 && (
                <div className="mt-6 space-y-3">
                  {currentStep > 1 && (
                    <button 
                      onClick={handlePrevStep}
                      className="w-full btn-outline"
                    >
                      上一步
                    </button>
                  )}
                  
                  {currentStep === 1 && (
                    <button 
                      onClick={handleNextStep}
                      className="w-full btn-primary"
                      disabled={!selectedAddress}
                    >
                      下一步：支付方式
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage