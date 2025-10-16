"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, ChevronDown } from "lucide-react"

const orders = [
  {
    id: "#1172553",
    product: "Lightweight Sneakers",
    productImage: "/pink-sneakers.jpg",
    customer: "Violeta Tilly",
    customerImage: "/diverse-woman-avatar.png",
    mobile: "(222) 111 - 57840",
    date: "11 Jan 2024",
    status: "Shipped",
    statusColor: "bg-teal-100 text-teal-700",
    payment: "Cash On Delivery",
  },
  {
    id: "#1172555",
    product: "Kids' Party Wear Frock",
    productImage: "/gold-dress.jpg",
    customer: "Danny Raj",
    customerImage: "/man-avatar.png",
    mobile: "(222) 687-9954",
    date: "23 Jan 2024",
    status: "Pending",
    statusColor: "bg-yellow-100 text-yellow-700",
    payment: "Online Payment",
  },
  {
    id: "#1202513",
    product: "Ladies' Slim Bag",
    productImage: "/red-bag.jpg",
    customer: "Sissera William",
    customerImage: "/woman-avatar-2.png",
    mobile: "(222) 987-1323",
    date: "19 Feb 2024",
    status: "Shipped",
    statusColor: "bg-teal-100 text-teal-700",
    payment: "Cash On Delivery",
  },
  {
    id: "#1202510",
    product: "Elegant Flower Pot",
    productImage: "/terracotta-pot-succulent.png",
    customer: "Red Stark",
    customerImage: "/man-avatar-2.png",
    mobile: "(222) 447-4518",
    date: "06 Mar 2024",
    status: "Cancelled",
    statusColor: "bg-red-100 text-red-700",
    payment: "Online Payment",
  },
  {
    id: "#1222516",
    product: "Trendy Sunglasses",
    productImage: "/stylish-sunglasses.png",
    customer: "Henry Milo",
    customerImage: "/man-avatar-3.png",
    mobile: "(222) 666-8080",
    date: "18 Mar 2024",
    status: "Shipped",
    statusColor: "bg-teal-100 text-teal-700",
    payment: "Cash On Delivery",
  },
  {
    id: "#1202513",
    product: "Sleek Modern Chair",
    productImage: "/pink-armchair.png",
    customer: "Sissera William",
    customerImage: "/woman-avatar-3.png",
    mobile: "(222) 144-1423",
    date: "19 Feb 2024",
    status: "Shipped",
    statusColor: "bg-teal-100 text-teal-700",
    payment: "Cash On Delivery",
  },
  {
    id: "#1202510",
    product: "Wireless Headphones",
    productImage: "/diverse-people-listening-headphones.png",
    customer: "Red Stark",
    customerImage: "/man-avatar-4.png",
    mobile: "(222) 985-4715",
    date: "06 Mar 2024",
    status: "Cancelled",
    statusColor: "bg-red-100 text-red-700",
    payment: "Online Payment",
  },
  {
    id: "#1222516",
    product: "Wireless Earbuds",
    productImage: "/wireless-earbuds-charging-case.png",
    customer: "Henry Milo",
    customerImage: "/man-avatar-5.jpg",
    mobile: "(222) 887-1323",
    date: "18 Mar 2024",
    status: "Shipped",
    statusColor: "bg-teal-100 text-teal-700",
    payment: "Cash On Delivery",
  },
]

export default function OrdersPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="p-6 mt-16">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">All Orders List</h1>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                Sort By <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input placeholder="Search Orders.." className="pl-10 w-64" />
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Order Id</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Product</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Customer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Mobile Number</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ordered Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Payment Mode</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-gray-900">{order.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={order.productImage || "/placeholder.svg"}
                          alt={order.product}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <span className="text-sm font-medium text-gray-900">{order.product}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={order.customerImage || "/placeholder.svg"}
                          alt={order.customer}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="text-sm text-gray-900">{order.customer}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{order.mobile}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{order.date}</span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={`${order.statusColor} font-medium`}>{order.status}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{order.payment}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 border-t">
              <p className="text-sm text-gray-600">
                Showing <span className="font-semibold">1 to 10</span> entries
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
