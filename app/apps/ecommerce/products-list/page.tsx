"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, ChevronDown, Edit, Trash2, Eye } from "lucide-react"

const products = [
  {
    id: "PRD-001",
    name: "Lightweight Sneakers",
    category: "Clothing & Apparel",
    price: 771,
    stock: 156,
    status: "Published",
    statusColor: "bg-green-100 text-green-700",
    image: "/pink-sneakers.jpg",
  },
  {
    id: "PRD-002",
    name: "Trendy Sunglasses",
    category: "Accessories",
    price: 251,
    stock: 89,
    status: "Published",
    statusColor: "bg-green-100 text-green-700",
    image: "/stylish-sunglasses.png",
  },
  {
    id: "PRD-003",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 251,
    stock: 0,
    status: "Out of Stock",
    statusColor: "bg-red-100 text-red-700",
    image: "/diverse-people-listening-headphones.png",
  },
  {
    id: "PRD-004",
    name: "Sleek Modern Chair",
    category: "Furniture",
    price: 314,
    stock: 45,
    status: "Published",
    statusColor: "bg-green-100 text-green-700",
    image: "/comfortable-armchair.png",
  },
  {
    id: "PRD-005",
    name: "Elegant Flower Pot",
    category: "Home & Garden",
    price: 314,
    stock: 23,
    status: "Draft",
    statusColor: "bg-yellow-100 text-yellow-700",
    image: "/terracotta-pot-succulent.png",
  },
]

export default function ProductsListPage() {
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
            <span className="text-gray-900">Products List</span>
          </div>

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Products List</h1>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                Sort By <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input placeholder="Search Products.." className="pl-10 w-64" />
              </div>
              <Button className="bg-blue-600">Add New Product</Button>
            </div>
          </div>

          {/* Products Table */}
          <div className="bg-white rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Product ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Product</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Price</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Stock</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-gray-900">{product.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <span className="text-sm font-medium text-gray-900">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{product.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-gray-900">${product.price}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{product.stock}</span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={`${product.statusColor} font-medium`}>{product.status}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 border-t">
              <p className="text-sm text-gray-600">
                Showing <span className="font-semibold">1 to 5</span> entries
              </p>
              <div className="flex items-center gap-2">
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
