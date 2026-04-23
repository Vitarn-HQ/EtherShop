import { motion } from 'framer-motion'
import { ShoppingCart, Ethereum } from 'lucide-react'

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="glass-card overflow-hidden group"
    >
      <div className="relative h-48 bg-gradient-to-br from-crypto-purple/20 to-crypto-blue/20 flex items-center justify-center">
        <div className="text-6xl">{product.emoji}</div>
        <div className="absolute top-3 right-3 bg-glass-200 backdrop-blur-xl px-3 py-1 rounded-full text-xs">
          {product.category}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ethereum className="w-4 h-4 text-crypto-purple" />
            <span className="font-bold text-crypto-purple">{product.price} ETH</span>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAddToCart(product)}
            className="p-2 bg-gradient-to-r from-crypto-purple to-crypto-blue rounded-lg hover:shadow-lg hover:shadow-crypto-purple/50 transition-all"
          >
            <ShoppingCart className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard
