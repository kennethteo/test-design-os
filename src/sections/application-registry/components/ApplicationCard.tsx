'use client'

import { ExternalLink } from 'lucide-react'
import type { Application } from '@/../product/sections/application-registry/types'
import { StatusBadge } from './StatusBadge'

interface ApplicationCardProps {
  application: Application
  tenantCount: number
  isSelected?: boolean
  onClick?: () => void
}

export function ApplicationCard({
  application,
  tenantCount,
  isSelected,
  onClick,
}: ApplicationCardProps) {
  return (
    <button
      onClick={onClick}
      className={`group w-full text-left rounded-xl border bg-white p-5 transition-all hover:shadow-md dark:bg-slate-800 ${
        isSelected
          ? 'border-indigo-500 ring-2 ring-indigo-500/20 dark:border-indigo-400'
          : 'border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600'
      }`}
    >
      {/* Header */}
      <div className="mb-3 flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">
            {application.name}
          </h3>
          <a
            href={application.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            {new URL(application.url).hostname}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <StatusBadge status={application.status} size="sm" />
      </div>

      {/* Description */}
      <p className="mb-4 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
        {application.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        {/* Health Status */}
        <div className="flex items-center gap-2">
          <div
            className={`h-2 w-2 rounded-full ${
              application.healthStatus === 'healthy'
                ? 'bg-emerald-500'
                : application.healthStatus === 'degraded'
                ? 'bg-amber-500'
                : 'bg-red-500'
            }`}
          />
          <span className="text-xs capitalize text-slate-500 dark:text-slate-400">
            {application.healthStatus}
          </span>
          {application.responseTimeMs !== null && (
            <span className="text-xs text-slate-400 dark:text-slate-500">
              {application.responseTimeMs}ms
            </span>
          )}
        </div>

        {/* Tenant Count */}
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {tenantCount} {tenantCount === 1 ? 'tenant' : 'tenants'}
        </span>
      </div>

      {/* Tags */}
      {application.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {application.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-700 dark:text-slate-400"
            >
              {tag}
            </span>
          ))}
          {application.tags.length > 3 && (
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-700 dark:text-slate-400">
              +{application.tags.length - 3}
            </span>
          )}
        </div>
      )}
    </button>
  )
}
