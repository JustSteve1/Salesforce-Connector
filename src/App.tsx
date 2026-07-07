import { CalendarDays, Download } from 'lucide-react'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { StatCard } from './components/dashboard/StatCard'
import { RevenueChart } from './components/dashboard/RevenueChart'
import { CategoryBarChart } from './components/dashboard/CategoryBarChart'
import { TrafficDonutChart } from './components/dashboard/TrafficDonutChart'
import { TopProductsTable } from './components/dashboard/TopProductsTable'
import { RecentActivity } from './components/dashboard/RecentActivity'
import { kpiMetrics } from './data/mockData'

function App() {
  return (
    <DashboardLayout>
      <div className="animate-fade-in-up mx-auto max-w-7xl space-y-6">
        {/* Page header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Dashboard Overview
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Welcome back — here&apos;s what&apos;s happening with your store today.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
            >
              <CalendarDays className="h-4 w-4 text-slate-400" />
              Last 30 days
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-500"
            >
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpiMetrics.map((metric) => (
            <StatCard key={metric.id} metric={metric} />
          ))}
        </div>

        {/* Revenue chart */}
        <RevenueChart />

        {/* Charts row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <CategoryBarChart />
          </div>
          <div className="lg:col-span-2">
            <TrafficDonutChart />
          </div>
        </div>

        {/* Table + activity */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <TopProductsTable />
          </div>
          <div>
            <RecentActivity />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default App
