import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Wallet, Store, Search, TrendingUp, Shield, Clock, CheckCircle } from 'lucide-react'
import ProductCard from './components/ProductCard'
import CartModal from './components/CartModal'
import WalletConnect from './components/WalletConnect'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [walletAddress, setWalletAddress] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  const addToCart = (product) => {
    setCart([...cart, { ...product, cartId: Date.now() }])
  }

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId))
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categories = ['all', 'electronics', 'fashion', 'digital', 'collectibles']

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0)

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="glass-card sticky top-4 mx-4 mt-4 p-4 z-50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Store className="w-8 h-8 text-crypto-purple" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-crypto-purple to-crypto-cyan bg-clip-text text-transparent">
              EtherShop
            </h1>
          </div>

          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="glass-input w-full pl-10"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <WalletConnect onConnect={setWalletAddress} />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 glass-card hover:bg-glass-200 transition-all"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-crypto-purple text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto px-4 py-12"
      >
        <div className="glass-card p-8 text-center">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-crypto-purple via-crypto-blue to-crypto-cyan bg-clip-text text-transparent">
            Decentralized Commerce
          </h2>
          <p className="text-gray-300 text-lg mb-6">
            Shop securely with cryptocurrency. No intermediaries, full control.
          </p>
          <div className="flex justify-center gap-8">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-crypto-purple" />
              <span className="text-sm">Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-crypto-blue" />
              <span className="text-sm">Instant</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-crypto-cyan" />
              <span className="text-sm">Verified</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-7xl mx-auto px-4 mb-8"
      >
        <div className="flex gap-3 flex-wrap">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl capitalize transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-crypto-purple to-crypto-blue text-white'
                  : 'glass-card hover:bg-glass-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Products Grid */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="max-w-7xl mx-auto px-4 pb-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </AnimatePresence>
        </div>
      </motion.section>

      {/* Cart Modal */}
      <AnimatePresence>
        {isCartOpen && (
          <CartModal
            cart={cart}
            total={total}
            onClose={() => setIsCartOpen(false)}
            onRemove={removeFromCart}
            onCheckout={() => {
              if (walletAddress) {
                alert('Processing payment...')
              } else {
                alert('Please connect wallet first')
              }
            }}
            walletConnected={!!walletAddress}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
