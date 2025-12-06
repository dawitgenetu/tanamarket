import { useQuery } from 'react-query'
import { ShoppingCart, Package, Users, DollarSign, TrendingUp, Clock } from 'lucide-react'
import { reportsAPI } from '../../services/api'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

function DashboardHome() {
  const { data: salesData } = useQuery('sales-stats', () => reportsAPI.getSales())

  const stats = [
    {
      title: 'Total Revenue',
      value: `ETB ${salesData?.data?.totalRevenue?.toLocaleString() || '0'}`,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-600',
    },
    {
      title: 'Total Orders',
      value: salesData?.data?.totalSales || 0,
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      title: 'Pending Orders',
      value: salesData?.data?.pendingOrders || 0,
      icon: Clock,
      color: 'from-yellow-500 to-orange-600',
    },
    {
      title: 'Shipped Orders',
      value: salesData?.data?.shippedOrders || 0,
      icon: Package,
      color: 'from-purple-500 to-pink-600',
    },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        Admin Dashboard
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Order Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[
              { name: 'Pending', value: salesData?.data?.pendingOrders || 0 },
              { name: 'Shipped', value: salesData?.data?.shippedOrders || 0 },
              { name: 'Delivered', value: salesData?.data?.deliveredOrders || 0 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold mb-4">Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={[
              { name: 'Jan', revenue: salesData?.data?.totalRevenue || 0 },
              { name: 'Feb', revenue: (salesData?.data?.totalRevenue || 0) * 0.8 },
              { name: 'Mar', revenue: (salesData?.data?.totalRevenue || 0) * 1.2 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default DashboardHome


