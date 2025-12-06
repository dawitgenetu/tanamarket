import { useQuery, useMutation, useQueryClient } from 'react-query'
import { CheckCircle, Truck, XCircle } from 'lucide-react'
import { ordersAPI } from '../../services/api'
import toast from 'react-hot-toast'

function Orders() {
  const queryClient = useQueryClient()
  const { data: orders } = useQuery('admin-orders', ordersAPI.getAll)

  const approveMutation = useMutation(ordersAPI.approve, {
    onSuccess: () => {
      queryClient.invalidateQueries('admin-orders')
      toast.success('Order approved!')
    },
  })

  const shipMutation = useMutation(ordersAPI.ship, {
    onSuccess: () => {
      queryClient.invalidateQueries('admin-orders')
      toast.success('Order shipped!')
    },
  })

  const cancelMutation = useMutation(ordersAPI.cancel, {
    onSuccess: () => {
      queryClient.invalidateQueries('admin-orders')
      toast.success('Order cancelled!')
    },
  })

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Orders Management</h2>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Order ID</th>
                <th className="text-left p-4">Customer</th>
                <th className="text-left p-4">Amount</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Payment</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders?.data?.map((order) => (
                <tr key={order._id} className="border-b hover:bg-gray-50">
                  <td className="p-4">#{order._id.slice(-8).toUpperCase()}</td>
                  <td className="p-4">{order.user?.name}</td>
                  <td className="p-4">ETB {order.totalAmount?.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      order.orderStatus === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.orderStatus === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      order.orderStatus === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.orderStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      order.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      {order.orderStatus === 'pending' && order.paymentStatus === 'paid' && (
                        <button
                          onClick={() => approveMutation.mutate(order._id)}
                          className="text-green-600 hover:text-green-800"
                          title="Approve"
                        >
                          <CheckCircle className="w-5 h-5" />
                        </button>
                      )}
                      {order.orderStatus === 'approved' && (
                        <button
                          onClick={() => shipMutation.mutate(order._id)}
                          className="text-blue-600 hover:text-blue-800"
                          title="Ship"
                        >
                          <Truck className="w-5 h-5" />
                        </button>
                      )}
                      {!['delivered', 'cancelled'].includes(order.orderStatus) && (
                        <button
                          onClick={() => cancelMutation.mutate(order._id)}
                          className="text-red-600 hover:text-red-800"
                          title="Cancel"
                        >
                          <XCircle className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Orders


