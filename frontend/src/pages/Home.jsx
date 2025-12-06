import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, TrendingUp, Shield, Zap } from 'lucide-react'
import { useQuery } from 'react-query'
import { productsAPI } from '../services/api'
import ProductCard from '../components/ProductCard'

function Home() {
  const { data: productsData } = useQuery('featured-products', () =>
    productsAPI.getAll({ limit: 12 })
  )

  const features = [
    {
      icon: ShoppingBag,
      title: 'Wide Selection',
      description: 'Browse through thousands of quality products',
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: 'Safe and secure payment processing',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping options',
    },
    {
      icon: TrendingUp,
      title: 'Best Prices',
      description: 'Competitive prices on all products',
    },
  ]

  return (
    <div>
      {/* Products Section - Shown First */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Our Products
            </h2>
            <p className="text-gray-600 text-lg">Discover our amazing collection</p>
          </div>

          {productsData?.products && productsData.products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productsData.products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No products available yet</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/categories" className="btn-primary">
              Browse All Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Welcome to <span className="text-yellow-300">Tana Market</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Discover amazing products at unbeatable prices. Shop with confidence and experience the future of
              e-commerce.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/categories" className="btn-primary bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4">
                Browse Categories
              </Link>
              <Link
                to="/categories"
                className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-4"
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

