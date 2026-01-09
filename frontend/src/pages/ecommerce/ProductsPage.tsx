import React, { useState, useEffect } from 'react'
import { Search, Filter, Grid, List, ShoppingCart } from 'lucide-react'
import EcommerceButton from '../../components/ui/EcommerceButton'
import EcommerceCard from '../../components/ui/EcommerceCard'
import ProductCard from '../../components/ui/ProductCard'
import { useCart } from '../../contexts/CartContext'

interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image?: string
  category: string
  tags: string[]
  rating: number
  reviewCount: number
  stock: number
  isFeatured: boolean
  isNew: boolean
  discount?: number
}

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000])
  const [sortBy, setSortBy] = useState<string>('default')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showCartNotification, setShowCartNotification] = useState(false)
  
  // 使用购物车上下文
  const { addItem } = useCart()

  // 模拟产品数据
  useEffect(() => {
    const mockProducts: Product[] = [
      {
        id: 'p1',
        name: '高级测试工具包',
        description: '包含全套测试工具和文档，支持多种测试场景，适合团队协作开发',
        price: 299.00,
        originalPrice: 399.00,
        category: '测试工具',
        tags: ['热门', '推荐'],
        rating: 4.8,
        reviewCount: 128,
        stock: 50,
        isFeatured: true,
        isNew: true,
        discount: 25
      },
      {
        id: 'p2',
        name: '自动化测试框架',
        description: '支持多种编程语言的测试框架，提供完整的测试解决方案，提高开发效率',
        price: 599.00,
        category: '测试框架',
        tags: ['企业级', '自动化'],
        rating: 4.9,
        reviewCount: 89,
        stock: 30,
        isFeatured: true,
        isNew: false
      },
      {
        id: 'p3',
        name: '性能测试套件',
        description: '专业的性能测试工具，支持大规模并发测试，提供详细的分析报告',
        price: 899.00,
        originalPrice: 1099.00,
        category: '性能测试',
        tags: ['专业版', '高性能'],
        rating: 4.7,
        reviewCount: 67,
        stock: 20,
        isFeatured: false,
        isNew: true,
        discount: 18
      },
      {
        id: 'p4',
        name: '安全测试工具',
        description: '全面的安全测试解决方案，检测漏洞和安全隐患，保障系统安全',
        price: 749.00,
        category: '安全测试',
        tags: ['安全', '漏洞检测'],
        rating: 4.6,
        reviewCount: 42,
        stock: 35,
        isFeatured: true,
        isNew: false
      },
      {
        id: 'p5',
        name: '移动端测试平台',
        description: '专为移动应用设计的测试平台，支持iOS和Android设备，自动化测试流程',
        price: 1299.00,
        category: '移动测试',
        tags: ['移动端', '跨平台'],
        rating: 4.5,
        reviewCount: 31,
        stock: 15,
        isFeatured: false,
        isNew: true
      },
      {
        id: 'p6',
        name: 'API测试工具',
        description: '强大的API接口测试工具，支持RESTful和GraphQL，可视化测试结果',
        price: 459.00,
        originalPrice: 599.00,
        category: 'API测试',
        tags: ['API', '接口测试'],
        rating: 4.4,
        reviewCount: 58,
        stock: 40,
        isFeatured: false,
        isNew: false,
        discount: 23
      },
      {
        id: 'p7',
        name: '数据库测试工具',
        description: '专业的数据库性能测试工具，支持多种数据库类型，优化查询性能',
        price: 689.00,
        category: '数据库测试',
        tags: ['数据库', '性能优化'],
        rating: 4.3,
        reviewCount: 26,
        stock: 25,
        isFeatured: true,
        isNew: false
      },
      {
        id: 'p8',
        name: 'UI自动化测试工具',
        description: '可视化UI测试工具，录制回放功能，支持Web和桌面应用测试',
        price: 799.00,
        originalPrice: 999.00,
        category: 'UI测试',
        tags: ['UI', '自动化'],
        rating: 4.2,
        reviewCount: 37,
        stock: 18,
        isFeatured: false,
        isNew: true,
        discount: 20
      }
    ]

    setTimeout(() => {
      setProducts(mockProducts)
      setFilteredProducts(mockProducts)
      setIsLoading(false)
    }, 600)
  }, [])

  // 过滤和排序产品
  useEffect(() => {
    let filtered = products

    // 搜索过滤
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // 分类过滤
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(product => product.category === categoryFilter)
    }

    // 价格范围过滤
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    // 排序
    switch (sortBy) {
      case 'price-low':
        filtered = [...filtered].sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered = [...filtered].sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered = [...filtered].sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        // 这里简单模拟，实际应该根据创建时间排序
        filtered = [...filtered].sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1))
        break
      default:
        // 默认排序：推荐产品在前
        filtered = [...filtered].sort((a, b) => (a.isFeatured === b.isFeatured ? 0 : a.isFeatured ? -1 : 1))
    }

    setFilteredProducts(filtered)
  }, [products, searchTerm, categoryFilter, priceRange, sortBy])

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))]

  const handleAddToCart = (productId: string) => {
    // 找到对应的产品
    const product = products.find(p => p.id === productId)
    
    if (product) {
      // 调用购物车上下文的addItem函数将商品添加到购物车
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image || '',
        quantity: 1,
        stock: product.stock // 修复：将maxQuantity改为stock，与CartItem接口保持一致
      })
      
      // 显示添加成功通知
      setShowCartNotification(true)
      setTimeout(() => setShowCartNotification(false), 3000)
    }
  }

  const handleAddToWishlist = (productId: string) => {
    // 这里应该调用收藏API
    alert(`已将商品 ${productId} 添加到收藏夹`)
  }

  // 购物车添加成功通知
  const CartNotification = () => (
    <div className={`fixed bottom-6 right-6 bg-green-500 text-white py-3 px-4 rounded-lg shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${showCartNotification ? 'translate-y-0' : 'translate-y-20 opacity-0'}`}>
      <div className="flex items-center space-x-2">
        <ShoppingCart className="w-5 h-5" />
        <span>商品已成功添加到购物车！</span>
      </div>
    </div>
  )

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">加载产品数据中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            测试工具商店
          </h1>
          <p className="text-gray-600">
            发现最适合您的专业测试工具和解决方案
          </p>
        </div>

        {/* 搜索和过滤栏 */}
        <div className="bg-white p-6 mb-6 rounded-lg shadow">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* 搜索框 */}
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索产品名称、描述或标签..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* 分类过滤 */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">所有分类</option>
                {categories.filter(cat => cat !== 'all').map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* 排序方式 */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="default">默认排序</option>
                <option value="price-low">价格从低到高</option>
                <option value="price-high">价格从高到低</option>
                <option value="rating">评分最高</option>
                <option value="newest">最新上架</option>
              </select>
            </div>
          </div>

          {/* 价格范围滑块 */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">价格范围</span>
              <span className="text-sm font-medium text-gray-900">
                ¥{priceRange[0]} - ¥{priceRange[1]}
              </span>
            </div>
            <div className="flex space-x-4">
              <input
                type="range"
                min="0"
                max="2000"
                step="50"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                className="w-full"
              />
              <input
                type="range"
                min="0"
                max="2000"
                step="50"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* 视图模式切换 */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-600">
            找到 {filteredProducts.length} 个产品
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 产品列表 */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white text-center py-16 rounded-lg shadow">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              没有找到匹配的产品
            </h3>
            <p className="text-gray-600 mb-6">
              尝试调整搜索条件或查看其他分类
            </p>
            <button
              onClick={() => {
                setSearchTerm('')
                setCategoryFilter('all')
                setPriceRange([0, 2000])
              }}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            >
              重置筛选条件
            </button>
          </div>
        ) : (
          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                originalPrice={product.originalPrice}
                image={product.image}
                rating={product.rating}
                reviewCount={product.reviewCount}
                isFeatured={product.isFeatured}
                isNew={product.isNew}
                onAddToCart={() => handleAddToCart(product.id)}
                onAddToWishlist={() => handleAddToWishlist(product.id)}
              />
            ))}
          </div>
        )}

        {/* 加载更多 */}
        {filteredProducts.length > 0 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => alert('加载更多产品')}
              className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
            >
              加载更多产品
            </button>
          </div>
        )}
      </div>
      {/* 渲染购物车通知组件 */}
      <CartNotification />
    </div>
  )
}

export default ProductsPage