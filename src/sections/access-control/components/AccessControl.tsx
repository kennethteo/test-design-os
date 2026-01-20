'use client'

import { useState } from 'react'
import type { AccessControlProps, Role, RoleScope } from '@/../product/sections/access-control/types'
import { RoleCard } from './RoleCard'
import { RoleDetailPanel } from './RoleDetailPanel'

type FilterTab = 'all' | 'global' | 'tenant'

export function AccessControl({
  roles,
  applications,
  onViewRole,
  onEditRole,
  onDeleteRole,
  onCreateRole,
  onUpdatePermission,
  onAddMember,
  onRemoveMember,
}: AccessControlProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all')
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null)

  const filteredRoles = roles.filter((role) => {
    if (activeTab === 'all') return true
    return role.scope === activeTab
  })

  const selectedRole = roles.find((r) => r.id === selectedRoleId)

  const globalCount = roles.filter((r) => r.scope === 'global').length
  const tenantCount = roles.filter((r) => r.scope === 'tenant').length

  const handleSelectRole = (roleId: string) => {
    setSelectedRoleId(roleId)
    onViewRole?.(roleId)
  }

  const handleCloseDetail = () => {
    setSelectedRoleId(null)
  }

  const tabs: { key: FilterTab; label: string; count: number }[] = [
    { key: 'all', label: 'All Roles', count: roles.length },
    { key: 'global', label: 'Global', count: globalCount },
    { key: 'tenant', label: 'Tenant', count: tenantCount },
  ]

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
                Access Control
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Manage roles and permissions for your applications
              </p>
            </div>
            <button
              onClick={() => onCreateRole?.()}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm hover:shadow-md"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Create Role
            </button>
          </div>

          {/* Tabs */}
          <div className="mt-6 flex gap-1 border-b border-slate-200 dark:border-slate-700 -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`
                  relative px-4 py-2.5 text-sm font-medium transition-colors
                  ${
                    activeTab === tab.key
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
                  }
                `}
              >
                <span className="flex items-center gap-2">
                  {tab.label}
                  <span
                    className={`
                      px-2 py-0.5 text-xs rounded-full
                      ${
                        activeTab === tab.key
                          ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      }
                    `}
                  >
                    {tab.count}
                  </span>
                </span>
                {activeTab === tab.key && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Roles List */}
          <div className={`flex-1 transition-all duration-300 ${selectedRole ? 'lg:max-w-[60%]' : ''}`}>
            {filteredRoles.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100">No roles found</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {activeTab === 'tenant' ? 'No tenant-specific roles have been created yet.' : 'Get started by creating your first role.'}
                </p>
              </div>
            ) : (
              <div className="grid gap-3">
                {filteredRoles.map((role) => (
                  <RoleCard
                    key={role.id}
                    role={role}
                    applications={applications}
                    isSelected={selectedRoleId === role.id}
                    onSelect={() => handleSelectRole(role.id)}
                    onEdit={() => onEditRole?.(role.id)}
                    onDelete={() => onDeleteRole?.(role.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Detail Panel */}
          {selectedRole && (
            <div className="hidden lg:block w-[40%] min-w-[380px]">
              <div className="sticky top-6">
                <RoleDetailPanel
                  role={selectedRole}
                  applications={applications}
                  onClose={handleCloseDetail}
                  onEdit={() => onEditRole?.(selectedRole.id)}
                  onDelete={() => onDeleteRole?.(selectedRole.id)}
                  onUpdatePermission={(appId, level) => onUpdatePermission?.(selectedRole.id, appId, level)}
                  onAddMember={() => onAddMember?.(selectedRole.id)}
                  onRemoveMember={(memberId) => onRemoveMember?.(selectedRole.id, memberId)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
