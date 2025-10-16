"use client"

import { Card } from "@/components/ui/card"
import { Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart } from "recharts"

const data = [
  { month: "Jan", sales: 400, revenue: 240 },
  { month: "Feb", sales: 300, revenue: 139 },
  { month: "Mar", sales: 600, revenue: 380 },
  { month: "Apr", sales: 280, revenue: 390 },
  { month: "May", sales: 500, revenue: 480 },
  { month: "Jun", sales: 350, revenue: 380 },
  { month: "Jul", sales: 450, revenue: 430 },
  { month: "Aug", sales: 400, revenue: 350 },
  { month: "Sep", sales: 550, revenue: 450 },
  { month: "Oct", sales: 380, revenue: 320 },
  { month: "Nov", sales: 480, revenue: 400 },
  { month: "Dec", sales: 420, revenue: 380 },
]

export function SalesOverview() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Sales Overview</h3>
        <select className="text-sm border rounded-lg px-3 py-1.5">
          <option>Sort by</option>
        </select>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Bar dataKey="sales" fill="#6366f1" radius={[8, 8, 0, 0]} />
          <Line type="monotone" dataKey="revenue" stroke="#ec4899" strokeWidth={2} />
        </ComposedChart>
      </ResponsiveContainer>
    </Card>
  )
}
