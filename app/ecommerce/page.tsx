import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { Package, ShoppingBag, TrendingUp, DollarSign } from "lucide-react"

export default function EcommercePage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Ecommerce</h1>
            <p className="text-gray-600">Manage your online store and products</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard title="Total Products" value="854" change="+12.5%" trend="up" icon={Package} color="purple" />
            <StatCard title="Orders Today" value="142" change="+8.3%" trend="up" icon={ShoppingBag} color="blue" />
            <StatCard
              title="Conversion Rate"
              value="3.24%"
              change="+0.5%"
              trend="up"
              icon={TrendingUp}
              color="orange"
            />
            <StatCard title="Revenue Today" value="$8,456" change="+15.2%" trend="up" icon={DollarSign} color="pink" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Top Products</h2>
              <div className="space-y-4">
                {[
                  { name: "Wireless Headphones", sales: 1234, revenue: "$49,360" },
                  { name: "Smart Watch Pro", sales: 987, revenue: "$39,480" },
                  { name: "Laptop Stand", sales: 856, revenue: "$25,680" },
                  { name: "USB-C Cable", sales: 745, revenue: "$11,175" },
                  { name: "Phone Case", sales: 623, revenue: "$9,345" },
                ].map((product, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{product.name}</p>
                      <p className="text-xs text-gray-500">{product.sales} sales</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{product.revenue}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Low Stock Alert</h2>
              <div className="space-y-4">
                {[
                  { name: "Wireless Mouse", stock: 12, status: "Low" },
                  { name: "Keyboard RGB", stock: 8, status: "Critical" },
                  { name: 'Monitor 27"', stock: 15, status: "Low" },
                  { name: "Webcam HD", stock: 5, status: "Critical" },
                  { name: "Desk Lamp", stock: 18, status: "Low" },
                ].map((product, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{product.name}</p>
                      <p className="text-xs text-gray-500">{product.stock} units left</p>
                    </div>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        product.status === "Critical" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
