import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { Package, MapPin, Clock } from 'lucide-react'
import { trackingAPI } from '../services/api'

function OrderTracking() {
  const { trackingNumber } = useParams()
  const { data, isLoading } = useQuery(
    ['tracking', trackingNumber],
    () => trackingAPI.get(trackingNumber),
    {
      enabled: !!trackingNumber,
    }
  )

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  const order = data?.data?.order
  const tracking = data?.data?.tracking

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-gray-500">Tracking information not found</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        Track Your Order
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <Package className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-semibold text-lg">Tracking Number</p>
                  <p className="text-2xl font-bold text-blue-600">{trackingNumber}</p>
                </div>
              </div>
              <span
                className={`px-4 py-2 rounded-full font-semibold ${
                  order.orderStatus === 'delivered'
                    ? 'bg-green-100 text-green-800'
                    : order.orderStatus === 'shipped'
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
              </span>
            </div>
          </div>

          {tracking && tracking.history && tracking.history.length > 0 && (
            <div className="card">
              <h2 className="text-2xl font-bold mb-6">Tracking History</h2>
              <div className="space-y-4">
                {tracking.history.map((entry, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                      {index < tracking.history.length - 1 && (
                        <div className="w-0.5 h-12 bg-gray-300 ml-1.5"></div>
                      )}
                    </div>
                    <div className="flex-grow">
                      <p className="font-semibold">{entry.status}</p>
                      {entry.location && (
                        <p className="text-sm text-gray-600 flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{entry.location}</span>
                        </p>
                      )}
                      {entry.note && <p className="text-sm text-gray-600 mt-1">{entry.note}</p>}
                      <p className="text-xs text-gray-500 mt-1 flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(entry.timestamp).toLocaleString()}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Order Details</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Order ID</p>
                <p className="font-semibold">#{order._id.slice(-8).toUpperCase()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="font-semibold text-lg text-blue-600">
                  ETB {order.totalAmount?.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Items</p>
                <p className="font-semibold">{order.items.length} item(s)</p>
              </div>
              {order.shippingAddress && (
                <div>
                  <p className="text-sm text-gray-600">Shipping Address</p>
                  <p className="font-semibold text-sm">
                    {order.shippingAddress.street}, {order.shippingAddress.city},{' '}
                    {order.shippingAddress.state}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderTracking


