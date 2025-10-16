"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const data = [
  { month: "Jan", thisYear: 400, lastYear: 240 },
  { month: "Feb", thisYear: 300, lastYear: 139 },
  { month: "Mar", thisYear: 200, lastYear: 380 },
  { month: "Apr", thisYear: 278, lastYear: 390 },
  { month: "May", thisYear: 189, lastYear: 480 },
  { month: "Jun", thisYear: 239, lastYear: 380 },
  { month: "Jul", thisYear: 349, lastYear: 430 },
]

export function SalesStatistics() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Sales Statistics</h3>
        <button className="text-purple-600 text-sm">Sort by</button>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="thisYear" fill="#6366f1" radius={[8, 8, 0, 0]} />
          <Bar dataKey="lastYear" fill="#ec4899" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
