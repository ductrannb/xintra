import { Card } from "@/components/ui/card"

const countries = [
  { name: "United States", flag: "🇺🇸", sales: "21,312", progress: 85 },
  { name: "Germany", flag: "🇩🇪", sales: "15,000", progress: 70 },
  { name: "Italy", flag: "🇮🇹", sales: "24,532", progress: 90 },
  { name: "Argentina", flag: "🇦🇷", sales: "10,123", progress: 50 },
  { name: "China", flag: "🇨🇳", sales: "12,342", progress: 60 },
  { name: "Japan", flag: "🇯🇵", sales: "15,323", progress: 75 },
]

export function SalesByCountry() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Sales by Country</h3>
        <button className="text-purple-600 text-sm">View All</button>
      </div>
      <div className="space-y-4">
        {countries.map((country, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{country.flag}</span>
                <span className="text-sm font-medium">{country.name}</span>
              </div>
              <span className="text-sm font-semibold">{country.sales}</span>
            </div>
            <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                style={{ width: `${country.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
