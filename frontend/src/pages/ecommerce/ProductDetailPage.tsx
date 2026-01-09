import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useCart } from '../../contexts/CartContext'
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  Share2, 
  ArrowLeft,
  Package,
  Truck,
  Shield,
  RotateCcw,
  CheckCircle,
  Minus,
  Plus
} from 'lucide-react'

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  description: string
  features: string[]
  specifications: { [key: string]: string }
  rating: number
  reviewCount: number
  stock: number
  tags: string[]
  images: string[]
}

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>()
  const { user } = useAuth()
  const { addItem } = useCart()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const [showCartNotification, setShowCartNotification] = useState(false)

  // 购物车添加成功通知组件
  const CartNotification = () => (
    <div className={`fixed bottom-6 right-6 bg-green-500 text-white py-3 px-4 rounded-lg shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${showCartNotification ? 'translate-y-0' : 'translate-y-20 opacity-0'}`}>
      <div className="flex items-center space-x-2">
        <ShoppingCart className="w-5 h-5" />
        <span>商品已成功添加到购物车！</span>
      </div>
    </div>
  )

  // 模拟产品数据
  const mockProducts: Product[] = [
    {
      id: '1',
      name: '高级自动化测试工具',
      price: 299,
      originalPrice: 399,
      image: '/api/placeholder/400/300',
      category: '自动化测试',
      description: '功能强大的自动化测试工具，支持Web、移动端和API测试，提供完整的测试生命周期管理。',
      features: [
        '支持Web、移动端、API测试',
        '可视化测试脚本录制',
        '智能测试用例生成',
        '实时测试报告',
        '团队协作功能'
      ],
      specifications: {
        '支持平台': 'Windows, macOS, Linux',
        '测试类型': '功能测试、性能测试、安全测试',
        '集成支持': 'Jenkins, GitLab, Jira',
        '许可证类型': '个人/团队/企业'
      },
      rating: 4.8,
      reviewCount: 128,
      stock: 50,
      tags: ['自动化', '测试工具', '企业级'],
      images: ['/api/placeholder/400/300', '/api/placeholder/400/300', '/api/placeholder/400/300']
    },
    {
      id: '2',
      name: '性能测试分析器',
      price: 199,
      image: '/api/placeholder/400/300',
      category: '性能测试',
      description: '专业的性能测试工具，提供详细的性能指标分析和优化建议。',
      features: [
        '实时性能监控',
        '负载测试',
        '压力测试',
        '性能瓶颈分析',
        '优化建议报告'
      ],
      specifications: {
        '支持协议': 'HTTP, HTTPS, WebSocket',
        '并发用户数': '最高10000',
        '报告格式': 'HTML, PDF, JSON',
        '监控指标': '响应时间、吞吐量、错误率'
      },
      rating: 4.6,
      reviewCount: 89,
      stock: 30,
      tags: ['性能测试', '监控', '分析'],
      images: ['/api/placeholder/400/300', '/api/placeholder/400/300']
    }
  ]

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true)
      // 模拟API调用
      setTimeout(() => {
        const foundProduct = mockProducts.find(p => p.id === productId)
        setProduct(foundProduct || null)
        setIsLoading(false)
      }, 500)
    }

    fetchProduct()
  }, [productId])

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    if (!product) return

    setIsAddingToCart(true)
    
    // 添加到购物车
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity,
      stock: product.stock
    })
    
    // 模拟API调用延迟
    setTimeout(() => {
      setIsAddingToCart(false)
      // 显示购物车添加成功通知
      setShowCartNotification(true)
      // 3秒后自动隐藏通知
      setTimeout(() => setShowCartNotification(false), 3000)
    }, 500)
  }

  const handleBuyNow = () => {
    if (!user) {
      navigate('/login')
      return
    }
    
    if (!product) return

    // 先添加到购物车
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity,
      stock: product.stock
    })
    
    // 然后跳转到结算页面
    navigate('/ecommerce/checkout')
  }

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 1)) {
      setQuantity(newQuantity)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-6 bg-secondary-200 rounded w-1/4 mb-4"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg h-96"></div>
              <div className="space-y-4">
                <div className="h-8 bg-secondary-200 rounded w-3/4"></div>
                <div className="h-4 bg-secondary-200 rounded w-1/2"></div>
                <div className="h-20 bg-secondary-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-secondary-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold text-secondary-900 mb-4">产品未找到</h1>
            <p className="text-secondary-600 mb-8">抱歉，您查找的产品不存在或已下架。</p>
            <button 
              onClick={() => navigate('/ecommerce/products')}
              className="btn-primary"
            >
              返回产品列表
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 面包屑导航 */}
        <nav className="flex items-center space-x-2 text-sm text-secondary-600 mb-6">
          <button 
            onClick={() => navigate('/ecommerce/products')}
            className="flex items-center space-x-1 hover:text-primary-600"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回产品列表</span>
          </button>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-secondary-900 font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 产品图片 */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <img 
                src={product.images[selectedImage]} 
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
            
            {/* 缩略图列表 */}
            <div className="flex space-x-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 border-2 rounded-lg overflow-hidden ${
                    selectedImage === index ? 'border-primary-500' : 'border-secondary-200'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* 产品信息 */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-secondary-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating) 
                          ? 'text-warning-500 fill-current' 
                          : 'text-secondary-300'
                      }`} 
                    />
                  ))}
                  <span className="text-sm text-secondary-600">
                    {product.rating} ({product.reviewCount} 条评价)
                  </span>
                </div>
                <span className="text-sm text-success-600 bg-success-50 px-2 py-1 rounded">
                  库存: {product.stock} 件
                </span>
              </div>
            </div>

            {/* 价格 */}
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <span className="text-3xl font-bold text-primary-600">¥{product.price}</span>
                {product.originalPrice && (
                  <span className="text-lg text-secondary-500 line-through">
                    ¥{product.originalPrice}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="text-sm text-danger-600 bg-danger-50 px-2 py-1 rounded">
                    节省 ¥{product.originalPrice - product.price}
                  </span>
                )}
              </div>
            </div>

            {/* 产品描述 */}
            <div>
              <p className="text-secondary-700 leading-relaxed">{product.description}</p>
            </div>

            {/* 数量选择 */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-secondary-700">数量:</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="w-8 h-8 rounded-full border border-secondary-300 flex items-center justify-center disabled:opacity-50"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stock}
                  className="w-8 h-8 rounded-full border border-secondary-300 flex items-center justify-center disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex space-x-4">
              <button
                onClick={handleAddToCart}
                disabled={isAddingToCart || product.stock === 0}
                className="flex-1 btn-primary flex items-center justify-center space-x-2"
              >
                {isAddingToCart ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>添加中...</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    <span>{product.stock === 0 ? '缺货' : '加入购物车'}</span>
                  </>
                )}
              </button>
              
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 btn-secondary flex items-center justify-center space-x-2"
              >
                <CheckCircle className="w-5 h-5" />
                <span>立即购买</span>
              </button>
            </div>

            {/* 附加操作 */}
            <div className="flex space-x-4">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border ${
                  isFavorite 
                    ? 'border-danger-200 text-danger-600 bg-danger-50' 
                    : 'border-secondary-200 text-secondary-600 hover:border-secondary-300'
                }`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                <span>{isFavorite ? '已收藏' : '收藏'}</span>
              </button>
              
              <button className="flex items-center space-x-2 px-4 py-2 rounded-lg border border-secondary-200 text-secondary-600 hover:border-secondary-300">
                <Share2 className="w-4 h-4" />
                <span>分享</span>
              </button>
            </div>

            {/* 服务保障 */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-secondary-200">
              <div className="flex items-center space-x-2">
                <Package className="w-5 h-5 text-primary-500" />
                <span className="text-sm text-secondary-600">正品保障</span>
              </div>
              <div className="flex items-center space-x-2">
                <Truck className="w-5 h-5 text-primary-500" />
                <span className="text-sm text-secondary-600">快速发货</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-primary-500" />
                <span className="text-sm text-secondary-600">质量保证</span>
              </div>
              <div className="flex items-center space-x-2">
                <RotateCcw className="w-5 h-5 text-primary-500" />
                <span className="text-sm text-secondary-600">7天退换</span>
              </div>
            </div>
          </div>
        </div>

        {/* 产品详情标签页 */}
        <div className="mt-12 bg-white rounded-lg">
          <div className="border-b border-secondary-200">
            <nav className="flex space-x-8">
              {['产品特性', '规格参数', '用户评价'].map((tab) => (
                <button
                  key={tab}
                  className="py-4 px-2 border-b-2 border-transparent text-secondary-600 hover:text-primary-600"
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-6">
            {/* 产品特性 */}
            <div>
              <h3 className="text-lg font-semibold mb-4">产品特性</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-success-500" />
                    <span className="text-secondary-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 规格参数 */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-4">规格参数</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex">
                    <span className="w-32 text-secondary-600 font-medium">{key}:</span>
                    <span className="text-secondary-700">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* 购物车添加成功通知 */}
      <CartNotification />
    </div>
  )
}

export default ProductDetailPage