import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { StatCard } from "@/components/stat-card"
import { SalesOverview } from "@/components/sales-overview"
import { OrderStatistics } from "@/components/order-statistics"
import { TopCategories } from "@/components/top-categories"
import { UpgradeBanner } from "@/components/upgrade-banner"
import { LatestTransactions } from "@/components/latest-transactions"
import { RecentActivity } from "@/components/recent-activity"
import { SalesStatistics } from "@/components/sales-statistics"
import { OverallStatistics } from "@/components/overall-statistics"
import { RecentOrders } from "@/components/recent-orders"
import { SalesByCountry } from "@/components/sales-by-country"
import { Button } from "@/components/ui/button"
import { Calendar, Filter } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />

      <main className="ml-64 pt-16 p-6">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-gray-500 mb-1">Dashboards / Sales</p>
            <h1 className="text-2xl font-bold">Sales Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Calendar className="w-4 h-4" />
              2024-10-15 to 2025-10-30
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700">Export</Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <StatCard title="Total Products" value="854" change="Increased by 2.08%" trend="up" color="blue" />
          <StatCard title="Total Customers" value="31,876" change="Increased by 1.08%" trend="up" color="purple" />
          <StatCard title="Total Revenue" value="$34,241" change="Increased by 1.08%" trend="up" color="pink" />
          <StatCard title="Total Orders" value="1,76,586" change="Increased by 5.18%" trend="up" color="orange" />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <SalesOverview />
          </div>
          <div className="space-y-6">
            <OrderStatistics />
            <TopCategories />
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <LatestTransactions />
          <RecentActivity />
          <UpgradeBanner />
        </div>

        {/* Third Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <SalesStatistics />
          </div>
          <OverallStatistics />
        </div>

        {/* Recent Orders */}
        <div className="mb-6">
          <RecentOrders />
        </div>

        {/* Sales by Country */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SalesByCountry />
        </div>
      </main>
    </div>
  )
}
