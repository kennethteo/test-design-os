'use client'

import type { Tenant, Member } from '@/../product/sections/tenant-management/types'
import { MemberList } from './MemberList'

interface TenantDetailsProps {
  tenant: Tenant
  members: Member[]
  onAddMember: () => void
  onRemoveMember: (memberId: string) => void
  depth: number
}

export function TenantDetails({
  tenant,
  members,
  onAddMember,
  onRemoveMember,
  depth
}: TenantDetailsProps) {
  const paddingLeft = depth * 24

  return (
    <div
      className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50"
      style={{ paddingLeft: `${40 + paddingLeft}px` }}
    >
      <div className="py-4 pr-4 space-y-5">
        {/* Description */}
        {tenant.description && (
          <div>
            <h4 className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
              Description
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {tenant.description}
            </p>
          </div>
        )}

        {/* Contact & Created */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Primary Contact */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              Primary Contact
            </h4>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                {tenant.primaryContact.name}
              </p>
              <a
                href={`mailto:${tenant.primaryContact.email}`}
                className="block text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
              >
                {tenant.primaryContact.email}
              </a>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {tenant.primaryContact.phone}
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              Details
            </h4>
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Status</dt>
                <dd className={`font-medium ${tenant.status === 'active' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
                  {tenant.status === 'active' ? 'Active' : 'Inactive'}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Members</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">{tenant.memberCount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Applications</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">{tenant.applicationCount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 dark:text-slate-400">Created</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">
                  {new Date(tenant.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Members */}
        <MemberList
          members={members}
          onAddMember={onAddMember}
          onRemoveMember={onRemoveMember}
        />
      </div>
    </div>
  )
}
