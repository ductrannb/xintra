"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Filter, Share2, Printer, Package, Truck, CheckCircle2, MapPin } from "lucide-react"

const orderItems = [
  {
    name: "Lightweight Sneakers",
    size: "Men's 10",
    color: "Light Pink",
    trackingId: "SPK1218153635",
    price: 1249,
    quantity: 1,
    total: 1249,
    image: "/pink-sneakers.jpg",
  },
  {
    name: "Kids' Party Wear Frock",
    size: "6-7 Years",
    color: "Gold",
    badge: "In Offer",
    trackingId: "SPK3789423789",
    price: 499,
    quantity: 2,
    total: 998,
    image: "/gold-dress.jpg",
  },
  {
    name: "Ladies' Slim Bag",
    size: "Small",
    color: "Red",
    badge: "32% Off",
    trackingId: "SPK1120324532",
    price: 799,
    quantity: 1,
    total: 799,
    image: "/red-bag.jpg",
  },
  {
    name: "Elegant Flower Pot",
    size: "33mm",
    color: "Brown",
    trackingId: "SPK1218153635",
    price: 1249,
    quantity: 1,
    total: 1249,
    image: "/terracotta-pot-succulent.png",
  },
  {
    name: "Trendy Sunglasses",
    size: "9",
    color: "Light Gray",
    badge: "In Offer",
    trackingId: "SPK3789423789",
    price: 499,
    quantity: 2,
    total: 998,
    image: "/stylish-sunglasses.png",
  },
  {
    name: "Sleek Modern Chair",
    size: "Small",
    color: "Yellow",
    badge: "32% Off",
    trackingId: "SPK1120324532",
    price: 799,
    quantity: 1,
    total: 799,
    image: "/comfortable-armchair.png",
  },
]

const trackingSteps = [
  {
    icon: Package,
    label: "Order Placed",
    description: "Order placed successfully by",
    user: "Austin Ninus",
    date: "May, 15",
    time: "",
    completed: true,
  },
  {
    icon: CheckCircle2,
    label: "Picked",
    description: "Your order has been collected by",
    company: "Suguna Enterprises.",
    date: "May 15, 21:08",
    time: "",
    completed: true,
  },
  {
    icon: Truck,
    label: "Shipping",
    description: "Order picked and en route to location.",
    date: "May 15, 21:08",
    time: "",
    completed: true,
  },
  {
    icon: MapPin,
    label: "Out For Delivery",
    description: "",
    date: "May 15, 15:10",
    time: "(expected)",
    completed: false,
  },
  { icon: CheckCircle2, label: "Delivered", description: "", date: "Nov 03, 18:42", time: "", completed: false },
]

export default function OrderDetailsPage() {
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
            <span className="text-gray-900">Order Details</span>
          </div>

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Order Details</h1>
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
            <div className="col-span-2">
              <div className="bg-white rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">
                      Order No - <span className="text-blue-600">#SPK-7832</span>
                    </h2>
                    <Badge className="bg-purple-100 text-purple-700">Estimated delivery : 30,Nov 2023</Badge>
                  </div>
                </div>

                {/* Order Items Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Item</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Tracking ID</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Price</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Quantity</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Total Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {orderItems.map((item, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-4">
                            <div className="flex items-start gap-3">
                              <img
                                src={item.image || "/placeholder.svg"}
                                alt={item.name}
                                className="w-16 h-16 rounded-lg object-cover"
                              />
                              <div>
                                <h3 className="font-medium text-gray-900 mb-1">{item.name}</h3>
                                <p className="text-sm text-gray-600">Size: {item.size}</p>
                                <div className="flex items-center gap-2">
                                  <p className="text-sm text-gray-600">Color: {item.color}</p>
                                  {item.badge && (
                                    <Badge className="bg-green-500 text-white text-xs">{item.badge}</Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className="text-sm text-blue-600">{item.trackingId}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="text-sm font-medium text-gray-900">${item.price}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="text-sm text-gray-600">{item.quantity}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="text-sm font-medium text-gray-900">${item.total}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-between items-center mt-6 pt-6 border-t">
                  <Button variant="outline" size="sm">
                    <Printer className="w-4 h-4 mr-2" />
                    Print
                  </Button>
                  <Button className="bg-blue-600">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Details
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Order Tracking */}
              <div className="bg-white rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-1">Order tracking</h3>
                <p className="text-sm text-gray-600 mb-4">
                  ID : <span className="text-blue-600">#245879</span>
                </p>

                <div className="mb-6">
                  <Input placeholder="Enter your order ID" className="mb-2" />
                  <Button className="w-full bg-blue-600">Track Order</Button>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Status :</p>
                    <Badge className="bg-green-100 text-green-700">Shipping</Badge>
                  </div>

                  {trackingSteps.map((step, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${step.completed ? "bg-blue-600" : "bg-gray-200"}`}
                        >
                          <step.icon className={`w-5 h-5 ${step.completed ? "text-white" : "text-gray-400"}`} />
                        </div>
                        {idx < trackingSteps.length - 1 && (
                          <div className={`w-0.5 h-12 ${step.completed ? "bg-blue-600" : "bg-gray-200"}`} />
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <h4 className="font-medium text-gray-900 mb-1">{step.label}</h4>
                        {step.description && (
                          <p className="text-sm text-gray-600 mb-1">
                            {step.description}
                            {step.user && <span className="text-blue-600"> {step.user}</span>}
                            {step.company && <span className="font-medium"> {step.company}</span>}
                          </p>
                        )}
                        <p className="text-sm text-gray-500">
                          {step.date} {step.time && <span className="text-gray-400">{step.time}</span>}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
                <p className="text-sm text-gray-600 mb-4">
                  ID : <span className="text-blue-600">#245879</span>
                </p>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Items :</span>
                    <span className="font-medium text-gray-900">06</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Applied Coupon :</span>
                    <span className="font-medium text-green-600">SP0578A</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Fees :</span>
                    <span className="font-medium text-red-600">+$29</span>
                  </div>
                  <div className="flex justify-between text-sm pt-3 border-t">
                    <span className="text-gray-600">Sub Total :</span>
                    <span className="font-medium text-gray-900">$3,799</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-3 border-t">
                    <span className="text-gray-900">Total Price :</span>
                    <span className="text-gray-900">$3,129</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
