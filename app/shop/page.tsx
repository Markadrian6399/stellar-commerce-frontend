"use client";

import { useState } from "react";
import ProductCard from "@/components/buyer/ProductCard";
import type { Product, CartItem } from "@/types";

// Mock products - replace with API call
const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Organic Apples",
    description: "Fresh organic apples from local farms",
    price: 5.99,
    category: "grocery",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400",
  },
  {
    id: "2",
    name: "Whole Grain Bread",
    description: "Artisan whole grain bread, baked daily",
    price: 4.50,
    category: "grocery",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
  },
  {
    id: "3",
    name: "Free Range Eggs",
    description: "Farm fresh free range eggs, dozen",
    price: 6.99,
    category: "grocery",
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400",
  },
];

export default function ShopPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Shop</h1>
        <div className="text-lg">
          Cart: <span className="font-bold">{cart.length} items</span>
          {cartTotal > 0 && (
            <span className="ml-4 text-blue-600 font-bold">
              ${cartTotal.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {MOCK_PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>

      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 shadow-lg">
          <div className="container mx-auto flex items-center justify-between">
            <span className="text-lg font-semibold">
              Total: ${cartTotal.toFixed(2)} USDC
            </span>
            <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
              Checkout ({cart.length} items)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
