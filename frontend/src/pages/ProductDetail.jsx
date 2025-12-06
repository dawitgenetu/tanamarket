import { useParams } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { ShoppingCart, Star, MessageSquare, Package } from 'lucide-react'
import { productsAPI, commentsAPI, cartAPI } from '../services/api'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

function ProductDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [comment, setComment] = useState('')
  const [rating, setRating] = useState(5)

  const { data: product, isLoading } = useQuery(['product', id], () => productsAPI.getById(id))
  const { data: comments } = useQuery(['comments', id], () => commentsAPI.getByProduct(id), {
    enabled: !!id,
  })

  const addToCartMutation = useMutation(
    ({ productId, quantity }) => cartAPI.add(productId, quantity),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart')
        toast.success('Added to cart!')
      },
    }
  )

  const commentMutation = useMutation(
    (data) => commentsAPI.create({ productId: id, ...data }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['comments', id])
        setComment('')
        toast.success('Comment added!')
      },
    }
  )

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Please login to add items to cart')
      return
    }
    addToCartMutation.mutate({ productId: id, quantity: 1 })
  }

  const handleSubmitComment = (e) => {
    e.preventDefault()
    if (!user) {
      toast.error('Please login to comment')
      return
    }
    commentMutation.mutate({ comment, rating })
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse">
          <div className="h-96 bg-gray-200 rounded-xl mb-6"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-gray-500">Product not found</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Images */}
        <div>
          <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-square mb-4">
            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[0].url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="w-24 h-24 text-gray-400" />
              </div>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-600">
              {product.rating?.toFixed(1) || '0.0'} ({product.numReviews || 0} reviews)
            </span>
          </div>

          <p className="text-3xl font-bold text-blue-600 mb-6">ETB {product.price?.toLocaleString()}</p>

          <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-2">
              <span className="font-semibold">Category:</span> {product.category}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <span className="font-semibold">Stock:</span>{' '}
              {product.stock > 0 ? (
                <span className="text-green-600">{product.stock} available</span>
              ) : (
                <span className="text-red-600">Out of stock</span>
              )}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">SKU:</span> {product.sku}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || addToCartMutation.isLoading}
            className="w-full btn-primary flex items-center justify-center space-x-2"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>

      {/* Comments Section */}
      <div className="card mt-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
          <MessageSquare className="w-6 h-6" />
          <span>Reviews & Comments</span>
        </h2>

        {user && (
          <form onSubmit={handleSubmitComment} className="mb-8 pb-8 border-b">
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Rating</label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your review..."
                className="input-field"
                rows={4}
                required
              />
            </div>
            <button type="submit" className="btn-primary" disabled={commentMutation.isLoading}>
              Submit Review
            </button>
          </form>
        )}

        <div className="space-y-4">
          {comments && comments.length > 0 ? (
            comments.map((c) => (
              <div key={c._id} className="border-b pb-4 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {c.user?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold">{c.user?.name}</p>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < (c.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(c.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700 ml-12">{c.comment}</p>
                {c.replies && c.replies.length > 0 && (
                  <div className="ml-12 mt-3 space-y-2">
                    {c.replies.map((reply, idx) => (
                      <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                        <p className="font-semibold text-sm mb-1">{reply.user?.name}</p>
                        <p className="text-sm text-gray-700">{reply.reply}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductDetail


