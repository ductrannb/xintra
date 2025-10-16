import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

const stats = [
  { label: "Total Sales", value: "$134,092", change: "+12.5%", trend: "up" },
  { label: "Total Income", value: "$53,908", change: "-8.5%", trend: "down" },
  { label: "Total Orders", value: "24,324", change: "+5.7%", trend: "up" },
  { label: "Conversion Rate", value: "6.8%", change: "+2.1%", trend: "up" },
  { label: "Total Expenses", value: "3,289", change: "-4.2%", trend: "down" },
]

export function OverallStatistics() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Overall Statistics</h3>
        <button className="text-purple-600 text-sm">View All</button>
      </div>
      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-lg font-semibold">{stat.value}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-sm ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                {stat.change}
              </span>
              {stat.trend === "up" ? (
                <TrendingUp className="w-4 h-4 text-green-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500" />
              )}
              <div className="w-16 h-8 bg-gray-100 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
