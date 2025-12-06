import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Package, ShoppingCart, MessageSquare } from 'lucide-react'
import DashboardHome from './DashboardHome'
import Products from './Products'
import Orders from './Orders'
import Comments from './Comments'

function ManagerDashboard() {
  const location = useLocation()

  const menuItems = [
    { path: '/manager', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/manager/products', icon: Package, label: 'Products' },
    { path: '/manager/orders', icon: ShoppingCart, label: 'Orders' },
    { path: '/manager/comments', icon: MessageSquare, label: 'Comments' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Manager Panel
              </h2>
              <nav className="space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.path
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3">
            <Routes>
              <Route index element={<DashboardHome />} />
              <Route path="products" element={<Products />} />
              <Route path="orders" element={<Orders />} />
              <Route path="comments" element={<Comments />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManagerDashboard


