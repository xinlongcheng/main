import React, { useState } from 'react'
import { 
  ShoppingCart, 
  Package, 
  TrendingUp,
  Star
} from 'lucide-react'

interface Product {
  id: string
  name: string
  description: string
  category: '测试工具' | '测试服务' | '测试模板' | '高级功能'
  price: number
  discountPrice?: number
  rating: number
  stock: number
  icon: React.ReactNode
  color: string
  bgColor: string
}

interface CartItem {
  productId: string
  quantity: number
  price: number
}

const EcommerceCenter: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [isViewingProduct, setIsViewingProduct] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const products: Product[] = [
    {
      id: 'test-automation-tool',
      name: '自动化测试工具',
      description: '专业的自动化测试解决方案，提升测试效率',
      category: '测试工具',
      price: 299,
      discountPrice: 249,
      rating: 4.8,
      stock: 50,
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'performance-testing',
      name: '性能测试服务',
      description: '全面的性能测试和优化服务',
      category: '测试服务',
      price: 599,
      rating: 4.9,
      stock: 25,
      icon: <Star className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'test-case-template',
      name: '测试用例模板库',
      description: '丰富的测试用例模板，快速开始测试',
      category: '测试模板',
      price: 99,
      discountPrice: 79,
      rating: 4.6,
      stock: 100,
      icon: <Package className="w-8 h-8" />,
      color: 'from-green-500 to-teal-500',
      bgColor: 'bg-green-50'
    },
    {
      id: 'advanced-analytics',
      name: '高级分析功能',
      description: '深度测试数据分析和报告功能',
      category: '高级功能',
      price: 199,
      rating: 4.7,
      stock: 30,
      icon: <ShoppingCart className="w-8 h-8" />,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50'
    }
  ]

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.productId === product.id)
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.productId === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ))
    } else {
      setCart([...cart, {
        productId: product.id,
        quantity: quantity,
        price: product.discountPrice || product.price
      }])
    }
    
    setIsViewingProduct(false)
    setSelectedProduct(null)
    setQuantity(1)
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <div className="min-h-[calc(100vh-80px)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">
            电商中心
          </h1>
          <p className="text-secondary-600">
            发现优质的测试工具和服务，提升您的测试效率
          </p>
        </div>

        {/* 购物车信息 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <ShoppingCart className="w-8 h-8 text-primary-500" />
              <div>
                <h3 className="text-lg font-semibold text-secondary-900">购物车</h3>
                <p className="text-secondary-600">
                  {getCartItemCount()} 件商品，总计 ￥{getTotalPrice()}
                </p>
              </div>
            </div>
            <button className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
              去结算
            </button>
          </div>
        </div>

        {/* 商品网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div 
              key={product.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-secondary-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => {
                setSelectedProduct(product)
                setIsViewingProduct(true)
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-16 h-16 bg-gradient-to-r ${product.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  {product.icon}
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  product.category === '测试工具' ? 'bg-blue-100 text-blue-700' :
                  product.category === '测试服务' ? 'bg-purple-100 text-purple-700' :
                  product.category === '测试模板' ? 'bg-green-100 text-green-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {product.category}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-secondary-900 mb-2">{product.name}</h3>
              <p className="text-secondary-600 mb-4">{product.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm text-secondary-600">{product.rating}</span>
                </div>
                
                <div className="text-right">
                  {product.discountPrice ? (
                    <>
                      <span className="text-lg font-bold text-primary-600">￥{product.discountPrice}</span>
                      <span className="text-sm text-secondary-500 line-through ml-2">￥{product.price}</span>
                    </>
                  ) : (
                    <span className="text-lg font-bold text-primary-600">￥{product.price}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 商品详情模态框 */}
        {isViewingProduct && selectedProduct && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-secondary-900">{selectedProduct.name}</h2>
                  <button 
                    onClick={() => setIsViewingProduct(false)}
                    className="text-secondary-500 hover:text-secondary-700"
                  >
                    ×
                  </button>
                </div>
                
                <div className={`w-20 h-20 bg-gradient-to-r ${selectedProduct.color} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                  {selectedProduct.icon}
                </div>
                
                <p className="text-secondary-600 mb-4">{selectedProduct.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-sm text-secondary-500">评分</div>
                    <div className="flex items-center justify-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="font-semibold">{selectedProduct.rating}</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-secondary-500">库存</div>
                    <div className="font-semibold">{selectedProduct.stock} 件</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-6">
                  <div className="text-2xl font-bold text-primary-600">
                    {selectedProduct.discountPrice ? (
                      <>
                        <span>￥{selectedProduct.discountPrice}</span>
                        <span className="text-sm text-secondary-500 line-through ml-2">￥{selectedProduct.price}</span>
                      </>
                    ) : (
                      <span>￥{selectedProduct.price}</span>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 bg-secondary-100 rounded-lg flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(Math.min(selectedProduct.stock, quantity + 1))}
                      className="w-8 h-8 bg-secondary-100 rounded-lg flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={() => addToCart(selectedProduct)}
                  className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-3 px-4 rounded-xl font-medium hover:opacity-90 transition-opacity"
                >
                  加入购物车
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default EcommerceCenter