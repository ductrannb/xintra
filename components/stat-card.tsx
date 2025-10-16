import { TrendingUp, TrendingDown } from "lucide-react"
import { Card } from "@/components/ui/card"

interface StatCardProps {
  title: string
  value: string
  change: string
  trend: "up" | "down"
  color: string
}

export function StatCard({ title, value, change, trend, color }: StatCardProps) {
  const colorClasses = {
    blue: "bg-blue-500",
    purple: "bg-purple-500",
    pink: "bg-pink-500",
    orange: "bg-orange-500",
  }

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold mb-2">{value}</h3>
          <div className="flex items-center gap-1 text-sm">
            {trend === "up" ? (
              <TrendingUp className="w-4 h-4 text-green-500" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500" />
            )}
            <span className={trend === "up" ? "text-green-500" : "text-red-500"}>{change}</span>
          </div>
        </div>
        <div
          className={`w-12 h-12 rounded-full ${colorClasses[color as keyof typeof colorClasses]} flex items-center justify-center`}
        >
          <span className="text-white text-xl">📦</span>
        </div>
      </div>
    </Card>
  )
}
