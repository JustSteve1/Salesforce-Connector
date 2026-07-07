import { recentActivity } from '../../data/mockData'

const avatarColors = [
  'from-indigo-500 to-violet-600',
  'from-emerald-500 to-teal-600',
  'from-amber-500 to-orange-600',
  'from-rose-500 to-pink-600',
  'from-cyan-500 to-blue-600',
]

export function RecentActivity() {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
        <h3 className="text-base font-semibold text-slate-900">Recent Activity</h3>
        <p className="text-sm text-slate-500">Latest customer actions and events</p>
      </div>

      <ul className="divide-y divide-slate-100">
        {recentActivity.map((item, index) => (
          <li
            key={item.id}
            className="flex items-start gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50/80 sm:px-6"
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${avatarColors[index % avatarColors.length]} text-xs font-semibold text-white`}
            >
              {item.avatar}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-slate-600">
                <span className="font-medium text-slate-800">{item.user}</span>{' '}
                {item.action}{' '}
                <span className="font-medium text-indigo-600">{item.target}</span>
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{item.time}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="border-t border-slate-100 px-5 py-3 sm:px-6">
        <button
          type="button"
          className="w-full rounded-lg py-2 text-sm font-medium text-indigo-600 transition-colors hover:bg-indigo-50"
        >
          View all activity
        </button>
      </div>
    </div>
  )
}
