import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { DollarSign, TrendingUp, ShoppingCart, Users } from "lucide-react"

export default function SalesPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Sales</h1>
            <p className="text-gray-600">Monitor your sales performance and revenue</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard
              title="Total Revenue"
              value="$124,563"
              change="+12.5%"
              trend="up"
              icon={DollarSign}
              color="purple"
            />
            <StatCard title="Sales Growth" value="23.8%" change="+5.2%" trend="up" icon={TrendingUp} color="blue" />
            <StatCard title="Total Orders" value="8,549" change="+8.1%" trend="up" icon={ShoppingCart} color="orange" />
            <StatCard title="Active Customers" value="2,847" change="+15.3%" trend="up" icon={Users} color="pink" />
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Recent Sales</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Order ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Product</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      id: "#ORD-001",
                      customer: "John Doe",
                      product: "Laptop Pro",
                      amount: "$1,299",
                      status: "Completed",
                    },
                    {
                      id: "#ORD-002",
                      customer: "Jane Smith",
                      product: "Wireless Mouse",
                      amount: "$49",
                      status: "Processing",
                    },
                    {
                      id: "#ORD-003",
                      customer: "Mike Johnson",
                      product: "Keyboard",
                      amount: "$89",
                      status: "Completed",
                    },
                    {
                      id: "#ORD-004",
                      customer: "Sarah Williams",
                      product: "Monitor 4K",
                      amount: "$599",
                      status: "Shipped",
                    },
                    { id: "#ORD-005", customer: "Tom Brown", product: "USB-C Hub", amount: "$39", status: "Completed" },
                  ].map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">{order.id}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{order.customer}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{order.product}</td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{order.amount}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                            order.status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : order.status === "Processing"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
