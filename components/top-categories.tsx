import { Card } from "@/components/ui/card"

const categories = [
  { name: "Clothing", sales: "33,421", orders: "3.5k Orders", progress: 85, color: "bg-purple-500" },
  { name: "Electronics", sales: "23,876", orders: "2.1k Orders", progress: 70, color: "bg-pink-500" },
  { name: "Furniture", sales: "14,317", orders: "1.8k Orders", progress: 60, color: "bg-blue-500" },
  { name: "Automobiles", sales: "10,218", orders: "856 Orders", progress: 45, color: "bg-orange-500" },
  { name: "Sports", sales: "16,354", orders: "1.2k Orders", progress: 55, color: "bg-green-500" },
]

export function TopCategories() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Top Selling Categories</h3>
      <div className="space-y-4">
        {categories.map((category, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">{category.name}</span>
              <div className="text-right">
                <p className="text-sm font-semibold">{category.sales}</p>
                <p className="text-xs text-gray-500">{category.orders}</p>
              </div>
            </div>
            <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`absolute left-0 top-0 h-full ${category.color} rounded-full`}
                style={{ width: `${category.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
