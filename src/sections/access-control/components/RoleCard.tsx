'use client'

import type { Role, Application } from '@/../product/sections/access-control/types'
import { PermissionBadge } from './PermissionBadge'

interface RoleCardProps {
  role: Role
  applications: Application[]
  isSelected: boolean
  onSelect: () => void
  onEdit?: () => void
  onDelete?: () => void
}

export function RoleCard({
  role,
  applications,
  isSelected,
  onSelect,
  onEdit,
  onDelete,
}: RoleCardProps) {
  const isSystem = role.type === 'system'
  const isGlobal = role.scope === 'global'

  // Get permission summary (count of each level)
  const permissionSummary = role.permissions.reduce(
    (acc, p) => {
      if (p.level !== 'none') {
        acc[p.level] = (acc[p.level] || 0) + 1
      }
      return acc
    },
    {} as Record<string, number>
  )

  return (
    <div
      onClick={onSelect}
      className={`
        group relative bg-white dark:bg-slate-900 rounded-xl border transition-all duration-200 cursor-pointer
        ${
          isSelected
            ? 'border-indigo-500 dark:border-indigo-400 ring-1 ring-indigo-500/20 dark:ring-indigo-400/20 shadow-md'
            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-sm'
        }
      `}
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Header with name and badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                {role.name}
              </h3>

              {/* System badge */}
              {isSystem && (
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-md bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                  <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  System
                </span>
              )}

              {/* Scope badge */}
              <span
                className={`
                  inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-md
                  ${
                    isGlobal
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300'
                      : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                  }
                `}
              >
                {isGlobal ? (
                  <>
                    <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                    </svg>
                    Global
                  </>
                ) : (
                  <>
                    <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                    </svg>
                    {role.tenantName || 'Tenant'}
                  </>
                )}
              </span>
            </div>

            {/* Description */}
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
              {role.description}
            </p>

            {/* Permission summary */}
            <div className="mt-3 flex items-center gap-3 flex-wrap">
              {Object.entries(permissionSummary).map(([level, count]) => (
                <div key={level} className="flex items-center gap-1.5">
                  <PermissionBadge level={level as 'view' | 'edit' | 'admin'} size="sm" />
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {count} {count === 1 ? 'app' : 'apps'}
                  </span>
                </div>
              ))}
              {Object.keys(permissionSummary).length === 0 && (
                <span className="text-xs text-slate-400 dark:text-slate-500">No permissions assigned</span>
              )}
            </div>
          </div>

          {/* Right side: members + actions */}
          <div className="flex flex-col items-end gap-3">
            {/* Action buttons (visible on hover or when selected) */}
            {!isSystem && (
              <div
                className={`flex items-center gap-1 transition-opacity ${
                  isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onEdit?.()
                  }}
                  className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
                  title="Edit role"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete?.()
                  }}
                  className="p-1.5 text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                  title="Delete role"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                </button>
              </div>
            )}

            {/* Members avatars */}
            <div className="flex items-center">
              {role.members.length > 0 ? (
                <>
                  <div className="flex -space-x-2">
                    {role.members.slice(0, 3).map((member, idx) => (
                      <div
                        key={member.id}
                        className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 dark:from-indigo-500 dark:to-indigo-700 flex items-center justify-center text-[10px] font-medium text-white ring-2 ring-white dark:ring-slate-900"
                        title={member.name}
                      >
                        {member.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                    ))}
                  </div>
                  {role.members.length > 3 && (
                    <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                      +{role.members.length - 3}
                    </span>
                  )}
                </>
              ) : (
                <span className="text-xs text-slate-400 dark:text-slate-500">No members</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
