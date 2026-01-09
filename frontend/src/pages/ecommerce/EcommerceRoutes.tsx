import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import ProductsPage from './ProductsPage'
import ProductDetailPage from './ProductDetailPage'
import CartPage from './CartPage'
import CheckoutPage from './CheckoutPage'
import OrdersPage from './OrdersPage'

// 保护路由组件
interface ProtectedRouteProps {
  children: React.ReactNode
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user } = useAuth()
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  return <>{children}</>
}

const EcommerceRoutes: React.FC = () => {
  return (
    <Routes>
      {/* 产品页面 - 公开访问 */}
      <Route path="products" element={<ProductsPage />} />
      
      {/* 产品详情页面 - 公开访问 */}
      <Route path="products/:productId" element={<ProductDetailPage />} />
      
      {/* 购物车 - 需要登录 */}
      <Route 
        path="cart" 
        element={
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        } 
      />
      
      {/* 结算页面 - 需要登录 */}
      <Route 
        path="checkout" 
        element={
          <ProtectedRoute>
            <CheckoutPage />
          </ProtectedRoute>
        } 
      />
      
      {/* 订单页面 - 需要登录 */}
      <Route 
        path="orders" 
        element={
          <ProtectedRoute>
            <OrdersPage />
          </ProtectedRoute>
        } 
      />
      
      {/* 默认重定向到产品页面 */}
      <Route path="/" element={<Navigate to="/products" replace />} />
    </Routes>
  )
}

export default EcommerceRoutes