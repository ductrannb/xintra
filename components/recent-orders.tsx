import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2 } from "lucide-react"

const orders = [
  {
    customer: "Allie Grater",
    email: "alliegrater@gmail.com",
    product: "Lightweight Jacket",
    quantity: 2,
    amount: "$49.99",
    status: "Pending",
    date: "20 Dec 2024",
  },
  {
    customer: "Gabe Lackmen",
    email: "gabelackmen@gmail.com",
    product: "Kitchen Knife Set",
    quantity: 4,
    amount: "$49.99",
    status: "Shipping",
  },
  {
    customer: "Doris Schutt",
    email: "dorisschutt@gmail.com",
    product: "Velvet Throw Blanket",
    quantity: 1,
    amount: "$29.99",
    status: "Shipped",
    date: "03 Nov 2024",
  },
  {
    customer: "Shonda Rhimes",
    email: "shondarhimes@gmail.com",
    product: "Aromatherapy Gift Set",
    quantity: 4,
    amount: "$32.99",
    status: "Shipped",
    date: "16 Aug 2024",
  },
  {
    customer: "Otto Matic",
    email: "ottomatic@gmail.com",
    product: "Recyclable Water Bottle",
    quantity: 2,
    amount: "$14.99",
    status: "Pending",
    date: "10 Oct 2024",
  },
]

export function RecentOrders() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Recent Orders</h3>
        <button className="text-purple-600 text-sm">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">
                <input type="checkbox" className="rounded" />
              </th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Customer</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Product</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Quantity</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Amount</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Status</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Date Ordered</th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="py-3 px-2">
                  <input type="checkbox" className="rounded" />
                </td>
                <td className="py-3 px-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={`/.jpg?height=32&width=32&query=${order.customer}`} />
                      <AvatarFallback>{order.customer[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{order.customer}</p>
                      <p className="text-xs text-gray-500">{order.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-2 text-sm">{order.product}</td>
                <td className="py-3 px-2 text-sm">{order.quantity}</td>
                <td className="py-3 px-2 text-sm font-medium">{order.amount}</td>
                <td className="py-3 px-2">
                  <Badge
                    variant="secondary"
                    className={
                      order.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : order.status === "Shipping"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                    }
                  >
                    {order.status}
                  </Badge>
                </td>
                <td className="py-3 px-2 text-sm text-gray-500">{order.date}</td>
                <td className="py-3 px-2">
                  <div className="flex items-center gap-2">
                    <button className="text-blue-600 hover:text-blue-700">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
