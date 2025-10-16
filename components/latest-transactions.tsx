import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const transactions = [
  { product: "Smart Watch", price: "$49.99", status: "Pending", color: "bg-purple-100 text-purple-700" },
  { product: "Eco-Cloud Pillow", price: "$9.99", status: "Shipped", color: "bg-blue-100 text-blue-700" },
  { product: "Ergonomic Bottle", price: "$9.99", status: "Pending", color: "bg-pink-100 text-pink-700" },
  { product: "Growth Lamp", price: "$24.99", status: "Delivered", color: "bg-green-100 text-green-700" },
  { product: "Airbuds", price: "$49.00", status: "Pending", color: "bg-yellow-100 text-yellow-700" },
]

export function LatestTransactions() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Latest Transactions</h3>
        <button className="text-purple-600 text-sm">View All</button>
      </div>
      <div className="space-y-4">
        {transactions.map((transaction, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={`/.jpg?height=40&width=40&query=${transaction.product}`} />
                <AvatarFallback>{transaction.product[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">{transaction.product}</p>
                <p className="text-xs text-gray-500">{transaction.price}</p>
              </div>
            </div>
            <Badge className={transaction.color} variant="secondary">
              {transaction.status}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}
