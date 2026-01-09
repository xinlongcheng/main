import React from 'react'
import { Link } from 'react-router-dom'
import { Gamepad2, Github, Mail, Heart } from 'lucide-react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    product: [
      { name: '测试用例管理', href: '/test-cases' },
      { name: '电商中心', href: '/ecommerce' },
      { name: '排行榜', href: '/leaderboard' },
      { name: '仪表板', href: '/' },
    ],
    support: [
      { name: '帮助文档', href: '#' },
      { name: '联系我们', href: '#' },
      { name: '反馈建议', href: '#' },
      { name: '状态页面', href: '#' },
    ],
    legal: [
      { name: '隐私政策', href: '#' },
      { name: '服务条款', href: '#' },
      { name: 'Cookie政策', href: '#' },
    ],
  }

  return (
    <footer className="bg-white/60 backdrop-blur-md border-t border-secondary-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* 品牌信息 */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                测试大师
              </span>
            </Link>
            
            <p className="text-secondary-600 mb-6 max-w-md">
              一个现代化的商城化测试用例管理平台，将枯燥的测试工作转化为有趣的电商体验，
              让测试管理像购物一样简单直观。
            </p>
            
            <div className="flex items-center space-x-4">
              <a 
                href="#" 
                className="p-2 rounded-lg bg-secondary-100 hover:bg-secondary-200 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-secondary-600" />
              </a>
              <a 
                href="#" 
                className="p-2 rounded-lg bg-secondary-100 hover:bg-secondary-200 transition-colors"
                aria-label="联系我们"
              >
                <Mail className="w-5 h-5 text-secondary-600" />
              </a>
            </div>
          </div>

          {/* 产品链接 */}
          <div>
            <h3 className="text-sm font-semibold text-secondary-900 uppercase tracking-wider mb-4">
              产品
            </h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-secondary-600 hover:text-primary-600 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 支持链接 */}
          <div>
            <h3 className="text-sm font-semibold text-secondary-900 uppercase tracking-wider mb-4">
              支持
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-secondary-600 hover:text-primary-600 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 法律链接 */}
          <div>
            <h3 className="text-sm font-semibold text-secondary-900 uppercase tracking-wider mb-4">
              法律
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-secondary-600 hover:text-primary-600 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 底部版权信息 */}
        <div className="mt-8 pt-8 border-t border-secondary-200 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 text-secondary-600 mb-4 md:mb-0">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-danger-500" />
            <span>for better testing experience</span>
          </div>
          
          <div className="text-secondary-500 text-sm">
            © {currentYear} 测试大师平台. 保留所有权利.
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer