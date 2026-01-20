import type { PermissionLevel } from '@/../product/sections/access-control/types'

interface PermissionBadgeProps {
  level: PermissionLevel
  size?: 'sm' | 'md'
}

export function PermissionBadge({ level, size = 'md' }: PermissionBadgeProps) {
  const sizeClasses = size === 'sm' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-1 text-xs'

  const levelConfig: Record<PermissionLevel, { label: string; classes: string }> = {
    none: {
      label: 'None',
      classes: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-500',
    },
    view: {
      label: 'View',
      classes: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    },
    edit: {
      label: 'Edit',
      classes: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    },
    admin: {
      label: 'Admin',
      classes: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
    },
  }

  const config = levelConfig[level]

  return (
    <span className={`inline-flex items-center font-medium rounded-md ${sizeClasses} ${config.classes}`}>
      {config.label}
    </span>
  )
}
