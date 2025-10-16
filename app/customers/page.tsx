import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { Users, UserPlus, UserCheck, UserX } from "lucide-react"

export default function CustomersPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
            <p className="text-gray-600">Manage your customer relationships</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard title="Total Customers" value="31,876" change="+18.2%" trend="up" icon={Users} color="purple" />
            <StatCard title="New Customers" value="1,245" change="+24.5%" trend="up" icon={UserPlus} color="blue" />
            <StatCard
              title="Active Customers"
              value="28,432"
              change="+12.8%"
              trend="up"
              icon={UserCheck}
              color="orange"
            />
            <StatCard title="Inactive" value="3,444" change="-5.2%" trend="down" icon={UserX} color="pink" />
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Customer List</h2>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                Add Customer
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Orders</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Total Spent</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "John Doe", email: "john@example.com", orders: 24, spent: "$3,456", status: "Active" },
                    { name: "Jane Smith", email: "jane@example.com", orders: 18, spent: "$2,890", status: "Active" },
                    { name: "Mike Johnson", email: "mike@example.com", orders: 32, spent: "$5,234", status: "Active" },
                    {
                      name: "Sarah Williams",
                      email: "sarah@example.com",
                      orders: 12,
                      spent: "$1,567",
                      status: "Inactive",
                    },
                    { name: "Tom Brown", email: "tom@example.com", orders: 45, spent: "$7,890", status: "Active" },
                  ].map((customer, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                            <span className="text-purple-600 font-medium">{customer.name.charAt(0)}</span>
                          </div>
                          <span className="text-sm font-medium text-gray-900">{customer.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{customer.email}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{customer.orders}</td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{customer.spent}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                            customer.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {customer.status}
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
