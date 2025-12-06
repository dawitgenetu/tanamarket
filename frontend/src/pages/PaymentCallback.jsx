import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useMutation } from 'react-query'
import { ordersAPI } from '../services/api'
import toast from 'react-hot-toast'

function PaymentCallback() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const txRef = searchParams.get('tx_ref')

  const verifyPaymentMutation = useMutation(
    (orderId) => ordersAPI.verifyPayment(orderId),
    {
      onSuccess: () => {
        toast.success('Payment verified successfully!')
        navigate('/orders')
      },
      onError: () => {
        toast.error('Payment verification failed')
        navigate('/orders')
      },
    }
  )

  useEffect(() => {
    // Extract order ID from tx_ref (format: TANA-{orderId}-{timestamp})
    if (txRef) {
      const orderId = txRef.split('-')[1]
      if (orderId) {
        verifyPaymentMutation.mutate(orderId)
      } else {
        navigate('/orders')
      }
    } else {
      navigate('/orders')
    }
  }, [txRef])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Verifying payment...</p>
      </div>
    </div>
  )
}

export default PaymentCallback


