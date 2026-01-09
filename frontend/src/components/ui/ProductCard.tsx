import React from 'react'
import { Star, ShoppingCart, Heart } from 'lucide-react'
import EcommerceCard from './EcommerceCard'
import EcommerceButton from './EcommerceButton'

interface ProductCardProps {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image?: string
  rating: number
  reviewCount: number
  isFeatured?: boolean
  isNew?: boolean
  onAddToCart?: (id: string) => void
  onAddToWishlist?: (id: string) => void
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  description,
  price,
  originalPrice,
  image,
  rating,
  reviewCount,
  isFeatured = false,
  isNew = false,
  onAddToCart,
  onAddToWishlist
}) => {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < Math.floor(rating) 
            ? 'fill-warning-500 text-warning-500' 
            : 'text-secondary-300'
        }`}
      />
    ))
  }

  return (
    <EcommerceCard hoverEffect={true} shadow="md" border={true}>
      <div className="relative">
        {/* 产品图片 */}
        <div className="aspect-w-16 aspect-h-9 bg-secondary-100 rounded-t-xl overflow-hidden">
          {image ? (
            <img 
              src={image} 
              alt={name}
              className="w-full h-48 object-cover"
            />
          ) : (
            <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
              <div className="text-4xl text-secondary-400">📦</div>
            </div>
          )}
        </div>

        {/* 标签 */}
        <div className="absolute top-3 left-3 flex flex-col space-y-2">
          {isFeatured && (
            <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              精选
            </span>
          )}
          {isNew && (
            <span className="bg-success-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              新品
            </span>
          )}
          {discount > 0 && (
            <span className="bg-danger-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              -{discount}%
            </span>
          )}
        </div>

        {/* 收藏按钮 */}
        <button
          onClick={() => onAddToWishlist?.(id)}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-danger-50 hover:text-danger-500 transition-colors"
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* 产品信息 */}
      <div className="p-4">
        <h3 className="font-semibold text-secondary-900 mb-1 line-clamp-1">
          {name}
        </h3>
        <p className="text-secondary-600 text-sm mb-3 line-clamp-2">
          {description}
        </p>

        {/* 评分 */}
        <div className="flex items-center space-x-1 mb-3">
          <div className="flex">{renderStars(rating)}</div>
          <span className="text-sm text-secondary-500">
            {rating} ({reviewCount})
          </span>
        </div>

        {/* 价格 */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-secondary-900">
              ¥{price.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-sm text-secondary-500 line-through">
                ¥{originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* 添加到购物车按钮 */}
        <EcommerceButton
          variant="primary"
          size="sm"
          icon={ShoppingCart}
          iconPosition="left"
          className="w-full"
          onClick={() => onAddToCart?.(id)}
        >
          加入购物车
        </EcommerceButton>
      </div>
    </EcommerceCard>
  )
}

export default ProductCard