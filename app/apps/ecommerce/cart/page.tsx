"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Minus, Plus, X, ShoppingBag } from "lucide-react"
import { useState } from "react"

const cartItems = [
  {
    id: 1,
    name: "Lightweight Sneakers",
    color: "Light Pink",
    size: "Men's 10",
    price: 771,
    originalPrice: 880,
    quantity: 1,
    image: "/pink-sneakers.jpg",
    inStock: true,
  },
  {
    id: 2,
    name: "Trendy Sunglasses",
    color: "Light Gray",
    size: "9",
    price: 251,
    originalPrice: 399,
    quantity: 2,
    image: "/stylish-sunglasses.png",
    inStock: true,
  },
  {
    id: 3,
    name: "Sleek Modern Chair",
    color: "Yellow",
    size: "Small",
    price: 314,
    originalPrice: 547,
    quantity: 1,
    image: "/comfortable-armchair.png",
    inStock: false,
  },
]

export default function CartPage() {
  const [items, setItems] = useState(cartItems)

  const updateQuantity = (id: number, delta: number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)))
  }

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discount = 150
  const shipping = 29
  const total = subtotal - discount + shipping

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="p-6 mt-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-4">
            <span className="text-blue-600">Apps</span>
            <span className="text-gray-400">→</span>
            <span className="text-blue-600">Ecommerce</span>
            <span className="text-gray-400">→</span>
            <span className="text-gray-900">Cart</span>
          </div>

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
            <Badge className="bg-blue-600 text-white">{items.length} Items</Badge>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-lg p-6">
                  <div className="flex gap-4">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                          <p className="text-sm text-gray-600">Color: {item.color}</p>
                          <p className="text-sm text-gray-600">Size: {item.size}</p>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-600">
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, -1)}>
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-12 text-center font-semibold">{item.quantity}</span>
                          <Button variant="outline" size="sm" onClick={() => updateQuantity(item.id, 1)}>
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <span className="text-xl font-bold text-gray-900">${item.price * item.quantity}</span>
                            <span className="text-sm text-gray-400 line-through">
                              ${item.originalPrice * item.quantity}
                            </span>
                          </div>
                          {!item.inStock && <Badge className="bg-red-100 text-red-700 mt-1">Out of Stock</Badge>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-white rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Apply Coupon Code</h3>
                <div className="flex gap-2">
                  <Input placeholder="Enter coupon code" className="flex-1" />
                  <Button className="bg-blue-600">Apply</Button>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-lg p-6 sticky top-24">
                <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium text-gray-900">${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Discount</span>
                    <span className="font-medium text-green-600">-${discount}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium text-gray-900">${shipping}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-3 border-t">
                    <span className="text-gray-900">Total</span>
                    <span className="text-gray-900">${total}</span>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 mb-3">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Proceed to Checkout
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Continue Shopping
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
