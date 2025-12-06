import { Link } from 'react-router-dom'
import { ShoppingCart, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useMutation, useQueryClient } from 'react-query'
import { cartAPI } from '../services/api'
import toast from 'react-hot-toast'

function ProductCard({ product }) {
  const { user } = useAuth()
  const queryClient = useQueryClient()

  const addToCartMutation = useMutation(
    ({ productId, quantity }) => cartAPI.add(productId, quantity),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart')
        toast.success('Added to cart!')
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to add to cart')
      },
    }
  )

  const handleAddToCart = (e) => {
    e.preventDefault()
    if (!user) {
      toast.error('Please login to add items to cart')
      return
    }
    addToCartMutation.mutate({ productId: product._id, quantity: 1 })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card group"
    >
      <Link to={`/products/${product._id}`}>
        <div className="relative overflow-hidden rounded-xl mb-4 bg-gray-100 aspect-square">
          {product.images && product.images.length > 0 ? (
            <img
              src={product.images[0].url || '/placeholder-product.jpg'}
              alt={product.images[0].alt || product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100">
              <ShoppingCart className="w-16 h-16 text-gray-400" />
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
              Out of Stock
            </div>
          )}
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{product.rating?.toFixed(1) || '0.0'}</span>
              <span className="text-sm text-gray-500">({product.numReviews || 0})</span>
            </div>
            <span className="text-lg font-bold text-blue-600">ETB {product.price?.toLocaleString()}</span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || addToCartMutation.isLoading}
            className="w-full btn-primary flex items-center justify-center space-x-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
          </button>
        </div>
      </Link>
    </motion.div>
  )
}

export default ProductCard


