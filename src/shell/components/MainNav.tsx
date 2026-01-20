'use client'

import {
  LayoutDashboard,
  AppWindow,
  Building2,
  Shield,
  Users,
  Settings,
  HelpCircle,
  type LucideIcon,
} from 'lucide-react'

export interface NavigationItem {
  label: string
  href: string
  icon?: string
  isActive?: boolean
  isDivider?: boolean
}

interface MainNavProps {
  items: NavigationItem[]
  collapsed?: boolean
  onNavigate?: (href: string) => void
}

const iconMap: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  applications: AppWindow,
  tenants: Building2,
  access: Shield,
  users: Users,
  settings: Settings,
  help: HelpCircle,
}

function getIcon(iconName?: string): LucideIcon {
  if (!iconName) return LayoutDashboard
  return iconMap[iconName.toLowerCase()] || LayoutDashboard
}

export function MainNav({ items, collapsed, onNavigate }: MainNavProps) {
  return (
    <nav className="space-y-1 px-2">
      {items.map((item, index) => {
        if (item.isDivider) {
          return (
            <div
              key={`divider-${index}`}
              className="my-3 border-t border-slate-200 dark:border-slate-800"
            />
          )
        }

        const Icon = getIcon(item.icon)

        return (
          <button
            key={item.href}
            onClick={() => onNavigate?.(item.href)}
            className={`
              w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium
              transition-colors duration-150
              ${
                item.isActive
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }
              ${collapsed ? 'justify-center' : ''}
            `}
            title={collapsed ? item.label : undefined}
          >
            <Icon
              className={`h-5 w-5 flex-shrink-0 ${
                item.isActive
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            />
            {!collapsed && <span>{item.label}</span>}
          </button>
        )
      })}
    </nav>
  )
}
