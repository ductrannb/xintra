"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Filter, Share2, Star, ShoppingCart, Heart, Minus, Plus } from "lucide-react"
import { useState } from "react"

const relatedProducts = [
  {
    id: 1,
    name: "Lightweight Sneakers",
    price: 771,
    originalPrice: 880,
    image: "/pink-sneakers.jpg",
    badge: "15% Off",
    badgeColor: "bg-blue-500",
  },
  {
    id: 2,
    name: "Trendy Sunglasses",
    price: 251,
    originalPrice: 399,
    image: "/stylish-sunglasses.png",
    badge: "32% Off",
    badgeColor: "bg-pink-500",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 251,
    originalPrice: 399,
    image: "/purple-headphones.png",
    badge: "21% Off",
    badgeColor: "bg-pink-500",
  },
  {
    id: 4,
    name: "Wireless Earbuds",
    price: 314,
    originalPrice: 547,
    image: "/wireless-earbuds-charging-case.png",
    badge: "50% Off",
    badgeColor: "bg-green-500",
  },
  {
    id: 5,
    name: "Kids Party Wear Frock",
    price: 236,
    originalPrice: null,
    image: "/gold-dress.jpg",
    badge: "15% Off",
    badgeColor: "bg-blue-500",
  },
]

const featuredProducts = [
  { name: "Leather Slim Bag", price: 1699, rating: 4.5, reviews: 21, image: "/red-bag.jpg" },
  { name: "Wireless Headphones", price: 7.99, rating: 4.2, reviews: 32, image: "/diverse-people-listening-headphones.png" },
  { name: "Wireless Earbuds", price: 1499, rating: 4.3, reviews: 21, image: "/wireless-earbuds-charging-case.png" },
  { name: "Voluptatem Jeans Cloth", price: 2239, rating: 4.5, reviews: 21, image: "/folded-denim-stack.png" },
  { name: "Lightweight Sneakers", price: 8.99, rating: 4.2, reviews: 21, image: "/diverse-sneaker-collection.png" },
]

export default function ProductDetailsPage() {
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState("purple")

  const colors = [
    { name: "purple", class: "bg-purple-600" },
    { name: "gray", class: "bg-gray-400" },
    { name: "pink", class: "bg-pink-400" },
    { name: "blue", class: "bg-blue-400" },
    { name: "orange", class: "bg-orange-400" },
  ]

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
            <span className="text-gray-900">Products Details</span>
          </div>

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Products Details</h1>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="col-span-2 space-y-6">
              {/* Product Overview */}
              <div className="bg-white rounded-lg p-6">
                <Badge className="bg-pink-500 text-white mb-4">Trending</Badge>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                    <img src="/modern-laptop-workspace.png" alt="Product" className="w-full h-auto object-contain" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      TechPro X10 Elite - 2024 Edition 15.6" 4K UHD Touchscreen Laptop with Intel i7, 16GB RAM, 1TB SSD,
                      GTX 1650 Ti, Windows 10 Home
                    </h2>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">(76 Reviews)</span>
                    </div>

                    <div className="mb-4">
                      <span className="text-3xl font-bold text-gray-900">$1,899</span>
                      <span className="text-lg text-gray-400 line-through ml-2">$2,499</span>
                      <Badge className="bg-green-500 text-white ml-2">Save up to 24% Off</Badge>
                    </div>

                    <p className="text-sm text-gray-600 mb-6">
                      Experience unmatched performance with the TechPro X10 Elite - 2024 Edition. Featuring a stunning
                      15.6" 4K UHD touchscreen, powerful Intel i7 processor, 16GB RAM, and 1TB SSD storage.
                    </p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div>
                        <span className="text-sm text-gray-600">RAM</span>
                        <p className="font-semibold">16GB</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Size</span>
                        <p className="font-semibold">15.6"</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">SSD Storage</span>
                        <p className="font-semibold">1TB</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <span className="text-sm text-gray-600 block mb-2">Quantity:</span>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-12 text-center font-semibold">{quantity}</span>
                        <Button variant="outline" size="sm" onClick={() => setQuantity(quantity + 1)}>
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="mb-6">
                      <span className="text-sm text-gray-600 block mb-2">Colors:</span>
                      <div className="flex items-center gap-2">
                        {colors.map((color) => (
                          <button
                            key={color.name}
                            onClick={() => setSelectedColor(color.name)}
                            className={`w-8 h-8 rounded-full ${color.class} ${selectedColor === color.name ? "ring-2 ring-offset-2 ring-blue-600" : ""}`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 mb-4">
                      <Badge className="bg-green-500 text-white">In Stock</Badge>
                      <Badge className="bg-blue-500 text-white">Free Shipping</Badge>
                      <Badge className="bg-purple-500 text-white">6 Months Warranty</Badge>
                      <Badge className="bg-teal-500 text-white">6 Axis Watch</Badge>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Buy Now
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button variant="outline" size="icon">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>

                    <Button variant="link" className="w-full mt-2 text-blue-600">
                      Compare
                    </Button>
                  </div>
                </div>
              </div>

              {/* Product Details Tabs */}
              <div className="bg-white rounded-lg p-6">
                <div className="flex gap-4 border-b mb-6">
                  <button className="pb-2 px-4 border-b-2 border-blue-600 text-blue-600 font-medium">
                    Product Details
                  </button>
                  <button className="pb-2 px-4 text-gray-600">Key Features</button>
                  <button className="pb-2 px-4 text-gray-600">Additional Features</button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Display:</h3>
                    <p className="text-sm text-gray-600">
                      Stunning 15.6-inch 4K UHD resolution with touchscreen capability for immersive visuals and easy
                      navigation.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Processor:</h3>
                    <p className="text-sm text-gray-600">
                      High-performance Intel Core i7 processor for seamless multitasking and powerful computing.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Memory:</h3>
                    <p className="text-sm text-gray-600">
                      16GB DDR4 RAM ensures smooth performance even with multiple applications running simultaneously.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Storage:</h3>
                    <p className="text-sm text-gray-600">
                      Spacious 1TB SSD for fast boot-up times and plenty of space for all your files and applications.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Graphics:</h3>
                    <p className="text-sm text-gray-600">
                      NVIDIA GeForce GTX 1650 Ti graphics card for excellent gaming and graphic design performance.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Operating System:</h3>
                    <p className="text-sm text-gray-600">
                      Pre-installed with Windows 10 Home for a familiar and user-friendly computing experience.
                    </p>
                  </div>
                </div>
              </div>

              {/* Reviews & Ratings */}
              <div className="bg-white rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Reviews & Ratings</h3>
                  <Button variant="link" className="text-blue-600">
                    View More Reviews
                  </Button>
                </div>

                <div className="flex items-center gap-8 mb-6">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-gray-900 mb-2">4.2</div>
                    <div className="flex items-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">Based on 213,631 ratings</p>
                  </div>
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <div key={stars} className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-gray-600 w-8">{stars}★</span>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-400" style={{ width: `${[70, 15, 8, 5, 2][5 - stars]}%` }} />
                        </div>
                        <span className="text-sm text-gray-600 w-12">{[70, 15, 8, 5, 2][5 - stars]}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="border-t pt-4">
                    <div className="flex items-start gap-4">
                      <img src="/diverse-user-avatars.png" alt="User" className="w-10 h-10 rounded-full" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-gray-900">Phillip John</span>
                          <span className="text-sm text-gray-500">• 3 days ago</span>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <h4 className="font-medium text-gray-900 mb-1">Powerful Performance!</h4>
                        <p className="text-sm text-gray-600">
                          This laptop exceeded my expectations! The 4K touchscreen is stunning, and the Intel i7
                          processor handles everything I throw at it with ease. Highly recommend!
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <button className="text-sm text-blue-600">Report abuse</button>
                          <button className="text-sm text-gray-600">👍 Helpful (23)</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Products */}
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Related Products</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Explore products similar to this one, where shoppers regularly engage.
                </p>
                <div className="grid grid-cols-5 gap-4">
                  {relatedProducts.map((product) => (
                    <div key={product.id} className="group cursor-pointer">
                      <div className="relative bg-gray-100 rounded-lg p-4 mb-2">
                        <Badge className={`${product.badgeColor} text-white text-xs absolute top-2 left-2`}>
                          {product.badge}
                        </Badge>
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-32 object-contain"
                        />
                        <button className="absolute bottom-2 right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                      <h4 className="text-sm font-medium text-gray-900 mb-1">{product.name}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-900">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-xs text-gray-400 line-through">${product.originalPrice}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Featured Products */}
              <div className="bg-white rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Featured Products</h3>
                  <button className="text-sm text-blue-600">View All</button>
                </div>
                <div className="space-y-4">
                  {featuredProducts.map((product, idx) => (
                    <div key={idx} className="flex gap-3">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 mb-1">{product.name}</h4>
                        <div className="flex items-center gap-1 mb-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                            />
                          ))}
                          <span className="text-xs text-gray-500">({product.reviews})</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900">${product.price}</span>
                      </div>
                      <Button size="sm" className="bg-blue-600">
                        Add to Cart
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
