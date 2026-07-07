import {
  BarChart3,
  FileText,
  LayoutDashboard,
  Package,
  Settings,
  Users,
  X,
} from 'lucide-react'
import { navItems } from '../../data/mockData'

const iconMap = {
  'layout-dashboard': LayoutDashboard,
  'bar-chart-3': BarChart3,
  users: Users,
  package: Package,
  'file-text': FileText,
  settings: Settings,
}

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  activeItem: string
  onNavigate: (id: string) => void
}

export function Sidebar({ isOpen, onClose, activeItem, onNavigate }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-900 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-800 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500">
              <BarChart3 className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-sm font-semibold tracking-tight text-white">
              Nexus Analytics
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon]
            const isActive = activeItem === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id)
                  onClose()
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-500/15 text-indigo-300'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.25 : 2} />
                {item.label}
              </button>
            )
          })}
        </nav>

        <div className="border-t border-slate-800 p-4">
          <div className="rounded-xl bg-slate-800/60 p-4">
            <p className="text-xs font-medium text-slate-300">Pro Plan</p>
            <p className="mt-1 text-xs text-slate-500">
              Unlock advanced reports and team features.
            </p>
            <button
              type="button"
              className="mt-3 w-full rounded-lg bg-indigo-500 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-400"
            >
              Upgrade
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
