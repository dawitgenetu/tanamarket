import { ShoppingCart, Package, Clock } from 'lucide-react'
import { useQuery } from 'react-query'
import { ordersAPI } from '../../services/api'

function DashboardHome() {
  const { data: orders } = useQuery('manager-orders', ordersAPI.getAll)

  const pendingOrders = orders?.data?.filter((o) => o.orderStatus === 'pending' && o.paymentStatus === 'paid') || []
  const shippedOrders = orders?.data?.filter((o) => o.orderStatus === 'shipped') || []

  const stats = [
    {
      title: 'Pending Orders',
      value: pendingOrders.length,
      icon: Clock,
      color: 'from-yellow-500 to-orange-600',
    },
    {
      title: 'Shipped Orders',
      value: shippedOrders.length,
      icon: Package,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      title: 'Total Orders',
      value: orders?.data?.length || 0,
      icon: ShoppingCart,
      color: 'from-purple-500 to-pink-600',
    },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        Manager Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
    </div>
  )
}

export default DashboardHome


