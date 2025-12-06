import { useQuery } from 'react-query'
import { Package, ShoppingCart, CheckCircle } from 'lucide-react'
import { ordersAPI } from '../../services/api'
import { Link } from 'react-router-dom'

function CustomerDashboard() {
  const { data: orders } = useQuery('customer-orders', ordersAPI.getAll)

  const myOrders = orders?.data || []
  const pendingOrders = myOrders.filter((o) => o.orderStatus === 'pending')
  const deliveredOrders = myOrders.filter((o) => o.orderStatus === 'delivered')

  const stats = [
    {
      title: 'Total Orders',
      value: myOrders.length,
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      title: 'Pending',
      value: pendingOrders.length,
      icon: Package,
      color: 'from-yellow-500 to-orange-600',
    },
    {
      title: 'Delivered',
      value: deliveredOrders.length,
      icon: CheckCircle,
      color: 'from-green-500 to-emerald-600',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        My Dashboard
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

      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Recent Orders</h2>
          <Link to="/orders" className="text-blue-600 hover:text-blue-800 font-medium">
            View All
          </Link>
        </div>
        {myOrders.length > 0 ? (
          <div className="space-y-4">
            {myOrders.slice(0, 5).map((order) => (
              <div key={order._id} className="border-b pb-4 last:border-0">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-blue-600">ETB {order.totalAmount?.toLocaleString()}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      order.orderStatus === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.orderStatus === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.orderStatus}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">No orders yet</p>
            <Link to="/products" className="btn-primary">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default CustomerDashboard


