'use client'

import type { Role, Application, PermissionLevel } from '@/../product/sections/access-control/types'
import { PermissionBadge } from './PermissionBadge'

interface RoleDetailPanelProps {
  role: Role
  applications: Application[]
  onClose: () => void
  onEdit?: () => void
  onDelete?: () => void
  onUpdatePermission?: (applicationId: string, level: PermissionLevel) => void
  onAddMember?: () => void
  onRemoveMember?: (memberId: string) => void
}

export function RoleDetailPanel({
  role,
  applications,
  onClose,
  onEdit,
  onDelete,
  onUpdatePermission,
  onAddMember,
  onRemoveMember,
}: RoleDetailPanelProps) {
  const isSystem = role.type === 'system'
  const isGlobal = role.scope === 'global'

  // Map applications to permissions
  const appPermissions = applications.map((app) => {
    const permission = role.permissions.find((p) => p.applicationId === app.id)
    return {
      ...app,
      level: permission?.level || 'none',
    }
  })

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 truncate">
                {role.name}
              </h2>
              {isSystem && (
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-md bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400">
                  System
                </span>
              )}
            </div>
            <div className="mt-1 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              {isGlobal ? (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                  </svg>
                  Global role
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                  </svg>
                  {role.tenantName}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto">
        {/* Description */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
            Description
          </h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {role.description}
          </p>
        </div>

        {/* Permissions */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
            Application Permissions
          </h3>
          <div className="space-y-2">
            {appPermissions.map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
              >
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {app.name}
                </span>
                {isSystem ? (
                  <PermissionBadge level={app.level} />
                ) : (
                  <PermissionSelector
                    value={app.level}
                    onChange={(level) => onUpdatePermission?.(app.id, level)}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Members */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Members ({role.members.length})
            </h3>
            <button
              onClick={() => onAddMember?.()}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
            >
              + Add member
            </button>
          </div>
          {role.members.length === 0 ? (
            <div className="py-6 text-center border border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
              <svg className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              <p className="text-sm text-slate-500 dark:text-slate-400">No members assigned</p>
              <button
                onClick={() => onAddMember?.()}
                className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
              >
                Add your first member
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              {role.members.map((member) => (
                <div
                  key={member.id}
                  className="group flex items-center justify-between py-2 px-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 dark:from-indigo-500 dark:to-indigo-700 flex items-center justify-center text-xs font-medium text-white">
                      {member.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {member.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {member.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveMember?.(member.id)}
                    className="p-1.5 text-slate-400 hover:text-red-500 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded-md hover:bg-red-50 dark:hover:bg-red-900/20"
                    title="Remove member"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      {!isSystem && (
        <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
          <button
            onClick={() => onDelete?.()}
            className="text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
          >
            Delete role
          </button>
          <button
            onClick={() => onEdit?.()}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm"
          >
            Edit role
          </button>
        </div>
      )}
    </div>
  )
}

// Permission selector dropdown
function PermissionSelector({
  value,
  onChange,
}: {
  value: PermissionLevel
  onChange: (level: PermissionLevel) => void
}) {
  const levels: { value: PermissionLevel; label: string }[] = [
    { value: 'none', label: 'None' },
    { value: 'view', label: 'View' },
    { value: 'edit', label: 'Edit' },
    { value: 'admin', label: 'Admin' },
  ]

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as PermissionLevel)}
      className={`
        text-xs font-medium px-2.5 py-1.5 rounded-md border cursor-pointer transition-colors
        focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500
        ${
          value === 'none'
            ? 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-500 dark:border-slate-700'
            : value === 'view'
            ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800'
            : value === 'edit'
            ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800'
            : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800'
        }
      `}
    >
      {levels.map((level) => (
        <option key={level.value} value={level.value}>
          {level.label}
        </option>
      ))}
    </select>
  )
}
