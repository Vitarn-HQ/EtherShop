import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Ethereum, Trash2 } from 'lucide-react'

const CartModal = ({ cart, total, onClose, onRemove, onCheckout, walletConnected }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: 500 }}
        animate={{ x: 0 }}
        exit={{ x: 500 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-card w-full max-w-md max-h-[80vh] overflow-hidden flex flex-col"
      >
        <div className="p-6 border-b border-glass-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-crypto-purple" />
              <h2 className="text-xl font-bold">Your Cart</h2>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 hover:bg-glass-200 rounded-lg transition-all"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <motion.div
                  key={item.cartId}
                  layout
                  className="flex items-center gap-4 p-3 bg-glass-100 rounded-xl"
                >
                  <div className="text-3xl">{item.emoji}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{item.name}</h4>
                    <div className="flex items-center gap-1 text-sm text-crypto-purple">
                      <Ethereum className="w-3 h-3" />
                      {item.price} ETH
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onRemove(item.cartId)}
                    className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-glass-200 space-y-4">
            <div className="flex items-center justify-between text-lg">
              <span className="font-semibold">Total</span>
              <div className="flex items-center gap-2">
                <Ethereum className="w-5 h-5 text-crypto-purple" />
                <span className="font-bold text-crypto-purple">{total.toFixed(4)} ETH</span>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onCheckout}
              disabled={!walletConnected}
              className={`w-full py-3 rounded-xl font-semibold transition-all ${
                walletConnected
                  ? 'bg-gradient-to-r from-crypto-purple to-crypto-blue hover:shadow-lg hover:shadow-crypto-purple/50'
                  : 'bg-gray-600 cursor-not-allowed'
              }`}
            >
              {walletConnected ? 'Checkout with Wallet' : 'Connect Wallet to Checkout'}
            </motion.button>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default CartModal
