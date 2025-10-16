"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, X, Star } from "lucide-react"

const wishlistItems = [
  {
    id: 1,
    name: "Lightweight Sneakers",
    category: "Stealth Series",
    price: 771,
    originalPrice: 880,
    rating: 4.5,
    reviews: 874,
    image: "/pink-sneakers.jpg",
    inStock: true,
    badge: "12% Off",
  },
  {
    id: 2,
    name: "Trendy Sunglasses",
    category: "Crystal Clear",
    price: 251,
    originalPrice: 399,
    rating: 4.7,
    reviews: 546,
    image: "/stylish-sunglasses.png",
    inStock: true,
    badge: "37% Off",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "SoundWave",
    price: 251,
    originalPrice: 399,
    rating: 4.6,
    reviews: 142,
    image: "/purple-headphones.png",
    inStock: false,
    badge: "37% Off",
  },
  {
    id: 4,
    name: "Sleek Modern Chair",
    category: "Artisanal Comfort",
    price: 314,
    originalPrice: 547,
    rating: 4.5,
    reviews: 211,
    image: "/comfortable-armchair.png",
    inStock: true,
    badge: "43% Off",
  },
]

export default function WishlistPage() {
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
            <span className="text-gray-900">Wishlist</span>
          </div>

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
            <Badge className="bg-blue-600 text-white">{wishlistItems.length} Items</Badge>
          </div>

          {/* Wishlist Grid */}
          <div className="grid grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow relative"
              >
                <button className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 z-10">
                  <X className="w-4 h-4 text-red-600" />
                </button>
                <div className="relative bg-gray-100 p-6">
                  <Badge className="bg-pink-500 text-white text-xs absolute top-2 left-2">{item.badge}</Badge>
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-48 object-contain" />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(item.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                      />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">({item.reviews})</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{item.category}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl font-bold text-gray-900">${item.price}</span>
                    <span className="text-sm text-gray-400 line-through">${item.originalPrice}</span>
                  </div>
                  {item.inStock ? (
                    <Button className="w-full bg-blue-600">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  ) : (
                    <Button className="w-full bg-transparent" variant="outline" disabled>
                      Out of Stock
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
