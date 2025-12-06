import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Package, Users, ShoppingCart, BarChart3, MessageSquare, FileText } from 'lucide-react'
import DashboardHome from './DashboardHome'
import Products from './Products'
import Orders from './Orders'
import UsersManagement from './UsersManagement'
import Reports from './Reports'
import Comments from './Comments'

function AdminDashboard() {
  const location = useLocation()

  const menuItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/products', icon: Package, label: 'Products' },
    { path: '/admin/orders', icon: ShoppingCart, label: 'Orders' },
    { path: '/admin/users', icon: Users, label: 'Users' },
    { path: '/admin/comments', icon: MessageSquare, label: 'Comments' },
    { path: '/admin/reports', icon: BarChart3, label: 'Reports' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Admin Panel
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

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Routes>
              <Route index element={<DashboardHome />} />
              <Route path="products" element={<Products />} />
              <Route path="orders" element={<Orders />} />
              <Route path="users" element={<UsersManagement />} />
              <Route path="comments" element={<Comments />} />
              <Route path="reports" element={<Reports />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard


