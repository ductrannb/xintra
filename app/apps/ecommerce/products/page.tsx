"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Filter, Share2, ShoppingCart, Star, ChevronDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const products = [
  {
    id: 1,
    name: "Stealth Series",
    category: "Lightweight Sneakers",
    price: 771,
    originalPrice: 880,
    rating: 4.5,
    reviews: 874,
    image: "/pink-sneakers.jpg",
    badges: ["Trending", "12% Off"],
    badgeColors: ["bg-blue-500", "bg-pink-500"],
  },
  {
    id: 2,
    name: "Twinkle Twirl",
    category: "Kids Party Wear Frock",
    price: 236,
    originalPrice: 267,
    rating: 4.2,
    reviews: 231,
    image: "/gold-dress.jpg",
    badges: ["15% Off"],
    badgeColors: ["bg-blue-500"],
  },
  {
    id: 3,
    name: "Sleek Elegance",
    category: "Ladies Slim Bag",
    price: 124,
    originalPrice: 214,
    rating: 4.8,
    reviews: 110,
    image: "/red-handbag.jpg",
    badges: ["24% Off"],
    badgeColors: ["bg-pink-500"],
  },
  {
    id: 4,
    name: "Serene Garden",
    category: "Elegant Flower Pot",
    price: 314,
    originalPrice: 547,
    rating: 4.6,
    reviews: 120,
    image: "/terracotta-pot-succulent.png",
    badges: ["60% Off"],
    badgeColors: ["bg-green-500"],
  },
  {
    id: 5,
    name: "Crystal Clear",
    category: "Trendy Sunglasses",
    price: 251,
    originalPrice: 399,
    rating: 4.7,
    reviews: 546,
    image: "/blue-sunglasses.png",
    badges: ["10% Off"],
    badgeColors: ["bg-pink-500"],
  },
  {
    id: 6,
    name: "Artisanal Comfort",
    category: "Sleek Modern Chair",
    price: 314,
    originalPrice: 547,
    rating: 4.5,
    reviews: 211,
    image: "/pink-armchair.png",
    badges: ["80% Off"],
    badgeColors: ["bg-green-500"],
  },
  {
    id: 7,
    name: "SmartSync 2024",
    category: "Advanced Smartwatch",
    price: 354,
    originalPrice: 455,
    rating: 4.9,
    reviews: 1423,
    image: "/modern-smartwatch.png",
    badges: ["Trending", "10% Off"],
    badgeColors: ["bg-red-500", "bg-orange-500"],
  },
  {
    id: 8,
    name: "Casual Everyday",
    category: "Classic T-Shirt",
    price: 251,
    originalPrice: 399,
    rating: 4.3,
    reviews: 142,
    image: "/purple-tshirt.jpg",
    badges: ["50% Off"],
    badgeColors: ["bg-pink-500"],
  },
  {
    id: 9,
    name: "Urban Flex",
    category: "Versatile Hoodie",
    price: 251,
    originalPrice: 399,
    rating: 4.6,
    reviews: 142,
    image: "/teal-hoodie.jpg",
    badges: ["15% Off"],
    badgeColors: ["bg-blue-500"],
  },
]

const categories = [
  { name: "Electronics", count: 7272, checked: true },
  { name: "Clothing & Apparel", count: 536, checked: false },
  { name: "Kitchen", count: 18289, checked: true },
]

const brands = [
  { name: "Ruby", count: 663, checked: true },
  { name: "Hadlirams", count: 2514, checked: true },
  { name: "Xiaomi", count: 781, checked: true },
  { name: "Samsung", count: 20, checked: false },
  { name: "Tommy & Hillfigure", count: 1112, checked: false },
]

const sizes = [
  { name: "Extra Small (XS)", count: 574, checked: true },
  { name: "Small (SM)", count: 1673, checked: false },
  { name: "Medium (MD)", count: 12245, checked: true },
  { name: "Large (L)", count: 677, checked: true },
]

export default function ProductsPage() {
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
            <span className="text-gray-900">Products</span>
          </div>

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Products</h1>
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

          <div className="flex gap-6">
            {/* Filters Sidebar */}
            <div className="w-80 bg-white rounded-lg p-6 h-fit">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold text-gray-900">Filter</h2>
                <button className="text-sm text-blue-600">Clear All</button>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox defaultChecked={category.checked} />
                        <label className="text-sm text-gray-700">{category.name}</label>
                      </div>
                      <span className="text-xs text-gray-500">({category.count})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                <Slider defaultValue={[8000, 40000]} max={50000} step={1000} className="mb-2" />
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>$8000.00</span>
                  <span>$40000.00</span>
                </div>
              </div>

              {/* Discount */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Discount</h3>
                <div className="space-y-2">
                  {["0% - 20%", "20% - 40%", "40% - 60%", "60% - 80%", "80% - 90%"].map((range, idx) => (
                    <div key={range} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox defaultChecked={idx === 1 || idx === 3} />
                        <label className="text-sm text-gray-700">{range}</label>
                      </div>
                      <span className="text-xs text-gray-500">({[245, 687, 123, 287, 6222][idx]})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brand */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Brand</h3>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <div key={brand.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox defaultChecked={brand.checked} />
                        <label className="text-sm text-gray-700">{brand.name}</label>
                      </div>
                      <span className="text-xs text-gray-500">({brand.count})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Sizes</h3>
                <div className="space-y-2">
                  {sizes.map((size) => (
                    <div key={size.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox defaultChecked={size.checked} />
                        <label className="text-sm text-gray-700">{size.name}</label>
                      </div>
                      <span className="text-xs text-gray-500">({size.count})</span>
                    </div>
                  ))}
                </div>
                <button className="text-sm text-blue-600 mt-2 flex items-center gap-1">
                  MORE <span className="text-lg">+</span>
                </button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="bg-white rounded-lg p-4 mb-4 flex items-center justify-between">
                <p className="text-sm">
                  Total <span className="text-pink-600 font-semibold">6678 Items</span> Available
                </p>
                <Button variant="outline" size="sm">
                  Sort By <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="relative bg-gray-100 p-6">
                      <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {product.badges.map((badge, idx) => (
                          <Badge key={idx} className={`${product.badgeColors[idx]} text-white text-xs`}>
                            {badge}
                          </Badge>
                        ))}
                      </div>
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-48 object-contain"
                      />
                      <button className="absolute bottom-2 right-2 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700">
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                        <span className="text-xs text-gray-500 ml-1">({product.reviews} Ratings)</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-gray-900">${product.price}</span>
                        <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 mt-6">
                <Button variant="outline" size="sm">
                  Previous
                </Button>
                <Button size="sm" className="bg-blue-600">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <Button variant="outline" size="sm">
                  4
                </Button>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
