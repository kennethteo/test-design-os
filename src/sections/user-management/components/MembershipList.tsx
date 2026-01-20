'use client'

import { useState } from 'react'
import type { TenantMembership, AvailableTenant, AvailableRole } from '@/../product/sections/user-management/types'

const roleColors = {
  Admin: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300',
  Manager: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
  Viewer: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
}

interface MembershipListProps {
  memberships: TenantMembership[]
  availableTenants: AvailableTenant[]
  availableRoles: AvailableRole[]
  onAddMembership: (tenantId: string, role: string) => void
  onRemoveMembership: (tenantId: string) => void
  onChangeRole: (tenantId: string, newRole: string) => void
}

export function MembershipList({
  memberships,
  availableTenants,
  availableRoles,
  onAddMembership,
  onRemoveMembership,
  onChangeRole
}: MembershipListProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [selectedTenant, setSelectedTenant] = useState('')
  const [selectedRole, setSelectedRole] = useState('Viewer')

  const handleAdd = () => {
    if (selectedTenant) {
      onAddMembership(selectedTenant, selectedRole)
      setIsAdding(false)
      setSelectedTenant('')
      setSelectedRole('Viewer')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Tenant Memberships ({memberships.length})
        </h4>
        {!isAdding && availableTenants.length > 0 && (
          <button
            onClick={() => setIsAdding(true)}
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add
          </button>
        )}
      </div>

      {/* Add Form */}
      {isAdding && (
        <div className="mb-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
          <div className="space-y-2">
            <select
              value={selectedTenant}
              onChange={(e) => setSelectedTenant(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            >
              <option value="">Select tenant...</option>
              {availableTenants.map(tenant => (
                <option key={tenant.id} value={tenant.id}>{tenant.name}</option>
              ))}
            </select>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            >
              {availableRoles.map(role => (
                <option key={role.id} value={role.name}>{role.name}</option>
              ))}
            </select>
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                disabled={!selectedTenant}
                className="flex-1 px-3 py-1.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 rounded-lg transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setIsAdding(false)
                  setSelectedTenant('')
                  setSelectedRole('Viewer')
                }}
                className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Membership List */}
      {memberships.length === 0 ? (
        <div className="py-4 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">No tenant memberships</p>
          {availableTenants.length > 0 && !isAdding && (
            <button
              onClick={() => setIsAdding(true)}
              className="mt-2 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
            >
              Add to a tenant
            </button>
          )}
        </div>
      ) : (
        <ul className="space-y-2">
          {memberships.map(membership => (
            <li
              key={membership.tenantId}
              className="group flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800 rounded-lg"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                  {membership.tenantName}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <select
                    value={membership.role}
                    onChange={(e) => onChangeRole(membership.tenantId, e.target.value)}
                    className={`appearance-none px-2 py-0.5 rounded-full text-xs font-medium cursor-pointer border-0 focus:ring-2 focus:ring-indigo-500/20 ${roleColors[membership.role]}`}
                  >
                    {availableRoles.map(role => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button
                onClick={() => onRemoveMembership(membership.tenantId)}
                className="flex-shrink-0 p-1.5 text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded hover:bg-white dark:hover:bg-slate-700"
                title="Remove membership"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
