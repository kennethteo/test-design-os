'use client'

import type { ApplicationStatus } from '@/../product/sections/application-registry/types'

interface StatusBadgeProps {
  status: ApplicationStatus
  size?: 'sm' | 'md'
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const baseStyles = 'inline-flex items-center font-medium capitalize rounded-full'

  const sizeStyles = size === 'sm'
    ? 'px-2 py-0.5 text-xs'
    : 'px-2.5 py-1 text-xs'

  const statusStyles = {
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    maintenance: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    deprecated: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
  }

  return (
    <span className={`${baseStyles} ${sizeStyles} ${statusStyles[status]}`}>
      {status}
    </span>
  )
}
