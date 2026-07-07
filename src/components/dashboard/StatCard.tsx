import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  Percent,
  ShoppingCart,
  Users,
} from 'lucide-react'
import type { KpiMetric } from '../../data/mockData'

const iconMap = {
  revenue: DollarSign,
  users: Users,
  conversion: Percent,
  order: ShoppingCart,
}

interface StatCardProps {
  metric: KpiMetric
}

export function StatCard({ metric }: StatCardProps) {
  const Icon = iconMap[metric.icon]
  const isPositive = metric.change >= 0

  return (
    <div className="group rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-100">
          <Icon className="h-5 w-5" strokeWidth={2} />
        </div>
        <div
          className={`flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold ${
            isPositive
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-rose-50 text-rose-700'
          }`}
        >
          {isPositive ? (
            <ArrowUpRight className="h-3.5 w-3.5" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" />
          )}
          {Math.abs(metric.change)}%
        </div>
      </div>

      <div className="mt-4">
        <p className="text-sm font-medium text-slate-500">{metric.label}</p>
        <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          {metric.value}
        </p>
        <p className="mt-1 text-xs text-slate-400">{metric.changeLabel}</p>
      </div>
    </div>
  )
}
