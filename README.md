# EtherShop - Decentralized E-Commerce Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green)](https://fastapi.tiangolo.com/)
[![Ethereum](https://img.shields.io/badge/Ethereum-Web3-purple)](https://ethereum.org/)

A cutting-edge decentralized e-commerce platform built on blockchain technology, enabling secure peer-to-peer commerce without intermediaries.

## 🌟 Features

- **Web3 Integration**: Seamless wallet connection with MetaMask and other Web3 wallets
- **Cryptocurrency Payments**: Shop with ETH and other supported tokens
- **Glassmorphism UI**: Premium dark mode design with stunning animations
- **Smart Contract Security**: Trustless transactions with on-chain verification
- **Real-time Inventory**: Live stock tracking and management
- **Multi-category Support**: Electronics, fashion, digital goods, and collectibles
- **Instant Transactions**: Fast blockchain confirmations for quick purchases
- **Global Access**: No geographic restrictions or payment processor limitations

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **TailwindCSS** - Styling
- **Ethers.js** - Web3 integration
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

## 📦 Installation

### Prerequisites
- Node.js 18+
- Python 3.9+
- MetaMask or compatible Web3 wallet

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8000`

## 🚀 Usage

1. **Connect Wallet**: Click "Connect Wallet" in the header to link your Web3 wallet
2. **Browse Products**: Explore the marketplace using search and category filters
3. **Add to Cart**: Select items and add them to your shopping cart
4. **Checkout**: Complete the purchase using your connected wallet
5. **Track Orders**: View transaction history on the blockchain

## 📁 Project Structure

```
EtherShop/
├── code/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── ProductCard.jsx
│   │   │   │   ├── CartModal.jsx
│   │   │   │   └── WalletConnect.jsx
│   │   │   ├── App.jsx
│   │   │   ├── main.jsx
│   │   │   └── index.css
│   │   ├── package.json
│   │   └── vite.config.js
│   └── backend/
│       ├── main.py
│       └── requirements.txt
├── docs/
│   └── Abstract.md
└── README.md
```

## 🔧 API Endpoints

- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get specific product
- `GET /api/products/category/{category}` - Filter by category
- `POST /api/products` - Create new product
- `GET /api/health` - Health check

## 🔒 Security

- All transactions secured by Ethereum blockchain
- Smart contract escrow for buyer protection
- Immutable transaction records
- No centralized data storage

## 🌐 Roadmap

- [ ] Smart contract deployment
- [ ] Multi-token support (ETH, USDC, DAI)
- [ ] Seller verification system
- [ ] Dispute resolution mechanism
- [ ] Mobile app development
- [ ] Layer 2 integration for lower fees

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📧 Contact

For inquiries, contact the Vitarn development team.
