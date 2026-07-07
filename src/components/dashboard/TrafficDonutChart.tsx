import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { trafficSources } from '../../data/mockData'

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ name: string; value: number; payload: { fill: string } }>
}) {
  if (!active || !payload?.length) return null
  const item = payload[0]

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg">
      <div className="flex items-center gap-2">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.payload.fill }}
        />
        <span className="text-xs font-semibold text-slate-700">{item.name}</span>
      </div>
      <p className="mt-1 text-xs text-slate-500">
        Share: <span className="font-semibold text-slate-800">{item.value}%</span>
      </p>
    </div>
  )
}

export function TrafficDonutChart() {
  const total = trafficSources.reduce((sum, s) => sum + s.value, 0)

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-slate-900">Traffic Sources</h3>
        <p className="text-sm text-slate-500">Where your visitors come from</p>
      </div>

      <div className="relative h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={trafficSources}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={82}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {trafficSources.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-slate-900">{total}%</span>
          <span className="text-xs text-slate-500">Total traffic</span>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {trafficSources.map((source) => (
          <div key={source.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: source.fill }}
              />
              <span className="text-slate-600">{source.name}</span>
            </div>
            <span className="font-medium text-slate-800">{source.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
