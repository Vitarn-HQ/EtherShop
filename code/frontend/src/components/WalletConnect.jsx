import { useState } from 'react'
import { motion } from 'framer-motion'
import { Wallet, ChevronDown } from 'lucide-react'

const WalletConnect = ({ onConnect }) => {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState('')

  const connectWallet = async () => {
    try {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts'
        })
        const account = accounts[0]
        setAddress(`${account.slice(0, 6)}...${account.slice(-4)}`)
        setIsConnected(true)
        onConnect(account)
      } else {
        alert('Please install MetaMask or another Web3 wallet')
      }
    } catch (error) {
      console.error('Error connecting wallet:', error)
    }
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={connectWallet}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
        isConnected
          ? 'bg-gradient-to-r from-crypto-purple to-crypto-blue'
          : 'glass-card hover:bg-glass-200'
      }`}
    >
      <Wallet className="w-5 h-5" />
      {isConnected ? address : 'Connect Wallet'}
    </motion.button>
  )
}

export default WalletConnect
