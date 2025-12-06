import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { useNavigate } from 'react-router-dom'
import { CreditCard, MapPin, User } from 'lucide-react'
import { cartAPI, ordersAPI } from '../services/api'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

function Checkout() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [shippingAddress, setShippingAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || '',
    country: user?.address?.country || 'Ethiopia',
  })

  const { data: cartData } = useQuery('cart', cartAPI.get, {
    enabled: !!user,
  })

  const createOrderMutation = useMutation(ordersAPI.create, {
    onSuccess: async (order) => {
      queryClient.invalidateQueries('cart')
      // Initialize payment
      try {
        const paymentResponse = await ordersAPI.initializePayment(order._id)
        // Redirect to Chapa payment page
        window.location.href = paymentResponse.data.checkout_url
      } catch (error) {
        toast.error('Failed to initialize payment')
      }
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create order')
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!cartData?.cart || cartData.cart.items.length === 0) {
      toast.error('Your cart is empty')
      return
    }
    createOrderMutation.mutate({ shippingAddress })
  }

  if (!user) {
    navigate('/login')
    return null
  }

  if (!cartData?.cart || cartData.cart.items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-gray-500 mb-4">Your cart is empty</p>
        <button onClick={() => navigate('/products')} className="btn-primary">
          Browse Products
        </button>
      </div>
    )
  }

  const total = cartData.total || 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
        Checkout
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
              <MapPin className="w-6 h-6" />
              <span>Shipping Address</span>
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Street Address</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.street}
                  onChange={(e) =>
                    setShippingAddress({ ...shippingAddress, street: e.target.value })
                  }
                  className="input-field"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">City</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.city}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, city: e.target.value })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">State/Region</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.state}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, state: e.target.value })
                    }
                    className="input-field"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Zip Code</label>
                  <input
                    type="text"
                    value={shippingAddress.zipCode}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, zipCode: e.target.value })
                    }
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Country</label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.country}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, country: e.target.value })
                    }
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
              <CreditCard className="w-6 h-6" />
              <span>Payment Method</span>
            </h2>
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
              <p className="font-semibold text-blue-900">Chapa Payment Gateway</p>
              <p className="text-sm text-blue-700 mt-1">
                You will be redirected to Chapa to complete your payment securely
              </p>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24">
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-6">
              {cartData.cart.items.map((item) => (
                <div key={item._id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.product.name} x {item.quantity}
                  </span>
                  <span className="font-semibold">
                    ETB {(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
              <div className="border-t pt-3 flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">ETB {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">Free</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg">
                <span className="font-bold">Total</span>
                <span className="font-bold text-blue-600">ETB {total.toLocaleString()}</span>
              </div>
            </div>
            <button
              type="submit"
              disabled={createOrderMutation.isLoading}
              className="w-full btn-primary"
            >
              {createOrderMutation.isLoading ? 'Processing...' : 'Proceed to Payment'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Checkout


