from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

app = FastAPI(title="EtherShop API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Product(BaseModel):
    id: int
    name: str
    description: str
    price: float
    category: str
    emoji: str
    stock: int
    seller: str

# Sample product data
products_db = [
    Product(
        id=1,
        name="Quantum Headset",
        description="High-fidelity wireless headphones with noise cancellation",
        price=0.15,
        category="electronics",
        emoji="🎧",
        stock=50,
        seller="0x1234...5678"
    ),
    Product(
        id=2,
        name="Crypto Watch",
        description="Smartwatch with real-time crypto price tracking",
        price=0.25,
        category="electronics",
        emoji="⌚",
        stock=30,
        seller="0xabcd...efgh"
    ),
    Product(
        id=3,
        name="NFT Hoodie",
        description="Limited edition streetwear with embedded NFT",
        price=0.08,
        category="fashion",
        emoji="👕",
        stock=100,
        seller="0x9876...5432"
    ),
    Product(
        id=4,
        name="Digital Art Pack",
        description="Collection of 10 unique digital artworks",
        price=0.05,
        category="digital",
        emoji="🎨",
        stock=999,
        seller="0xfedc...ba98"
    ),
    Product(
        id=5,
        name="Rare Trading Card",
        description="Blockchain-verified collectible trading card",
        price=0.5,
        category="collectibles",
        emoji="🃏",
        stock=5,
        seller="0x1111...2222"
    ),
    Product(
        id=6,
        name="Smart Glasses",
        description="AR-enabled glasses with crypto wallet integration",
        price=0.35,
        category="electronics",
        emoji="👓",
        stock=25,
        seller="0x3333...4444"
    ),
    Product(
        id=7,
        name="Designer Sneakers",
        description="Premium sneakers with digital twin NFT",
        price=0.2,
        category="fashion",
        emoji="👟",
        stock=40,
        seller="0x5555...6666"
    ),
    Product(
        id=8,
        name="Game Token Bundle",
        description="1000 tokens for popular blockchain games",
        price=0.1,
        category="digital",
        emoji="🎮",
        stock=500,
        seller="0x7777...8888"
    ),
]

@app.get("/")
async def root():
    return {"message": "EtherShop API - Decentralized Commerce Platform"}

@app.get("/api/products", response_model=List[Product])
async def get_products():
    return products_db

@app.get("/api/products/{product_id}", response_model=Product)
async def get_product(product_id: int):
    product = next((p for p in products_db if p.id == product_id), None)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product

@app.get("/api/products/category/{category}", response_model=List[Product])
async def get_products_by_category(category: str):
    return [p for p in products_db if p.category == category]

@app.post("/api/products", response_model=Product)
async def create_product(product: Product):
    product.id = max(p.id for p in products_db) + 1
    products_db.append(product)
    return product

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "products_count": len(products_db)}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
