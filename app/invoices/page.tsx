import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { StatCard } from "@/components/stat-card"
import { FileText, DollarSign, Clock, CheckCircle } from "lucide-react"

export default function InvoicesPage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Invoices</h1>
            <p className="text-gray-600">Manage and track your invoices</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard title="Total Invoices" value="1,245" change="+8.2%" trend="up" icon={FileText} color="purple" />
            <StatCard title="Paid" value="$124,563" change="+12.5%" trend="up" icon={CheckCircle} color="blue" />
            <StatCard title="Pending" value="$34,890" change="+5.3%" trend="up" icon={Clock} color="orange" />
            <StatCard title="Overdue" value="$8,456" change="-2.1%" trend="down" icon={DollarSign} color="pink" />
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Recent Invoices</h2>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                Create Invoice
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Invoice ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Client</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: "INV-001", client: "Acme Corp", date: "Jan 15, 2025", amount: "$5,240", status: "Paid" },
                    {
                      id: "INV-002",
                      client: "Tech Solutions",
                      date: "Jan 14, 2025",
                      amount: "$3,890",
                      status: "Pending",
                    },
                    { id: "INV-003", client: "Design Studio", date: "Jan 12, 2025", amount: "$7,650", status: "Paid" },
                    {
                      id: "INV-004",
                      client: "Marketing Inc",
                      date: "Jan 10, 2025",
                      amount: "$2,340",
                      status: "Overdue",
                    },
                    { id: "INV-005", client: "Startup Labs", date: "Jan 08, 2025", amount: "$4,560", status: "Paid" },
                  ].map((invoice) => (
                    <tr key={invoice.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{invoice.id}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{invoice.client}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{invoice.date}</td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{invoice.amount}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                            invoice.status === "Paid"
                              ? "bg-green-100 text-green-700"
                              : invoice.status === "Pending"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {invoice.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">View</button>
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
