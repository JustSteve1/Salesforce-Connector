import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { topProducts } from '../../data/mockData'

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export function TopProductsTable() {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
        <h3 className="text-base font-semibold text-slate-900">Top Products</h3>
        <p className="text-sm text-slate-500">Best performing products this month</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px]">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
              <th className="px-5 py-3 sm:px-6">Product</th>
              <th className="px-5 py-3 sm:px-6">Category</th>
              <th className="px-5 py-3 sm:px-6 text-right">Units Sold</th>
              <th className="px-5 py-3 sm:px-6 text-right">Revenue</th>
              <th className="px-5 py-3 sm:px-6 text-right">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {topProducts.map((product, index) => {
              const isPositive = product.trend >= 0
              return (
                <tr
                  key={product.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  <td className="px-5 py-3.5 sm:px-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-500">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium text-slate-800">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 sm:px-6">
                    <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right text-sm text-slate-600 sm:px-6">
                    {product.unitsSold.toLocaleString()}
                  </td>
                  <td className="px-5 py-3.5 text-right text-sm font-medium text-slate-800 sm:px-6">
                    {formatCurrency(product.revenue)}
                  </td>
                  <td className="px-5 py-3.5 sm:px-6">
                    <div className="flex items-center justify-end gap-0.5">
                      <span
                        className={`inline-flex items-center gap-0.5 text-xs font-semibold ${
                          isPositive ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {isPositive ? (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowDownRight className="h-3.5 w-3.5" />
                        )}
                        {Math.abs(product.trend)}%
                      </span>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
