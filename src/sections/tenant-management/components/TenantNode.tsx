'use client'

import type { Tenant, Member } from '@/../product/sections/tenant-management/types'
import { TenantDetails } from './TenantDetails'

interface TenantTreeNode extends Tenant {
  children: TenantTreeNode[]
}

interface TenantNodeProps {
  tenant: TenantTreeNode
  children: TenantTreeNode[]
  members: Member[]
  depth: number
  isExpanded: boolean
  isSelected: boolean
  onToggleExpand: () => void
  onSelect: () => void
  onEdit: () => void
  onDelete: () => void
  onAddMember: () => void
  onRemoveMember: (memberId: string) => void
  // For recursive children
  expandedIds: Set<string>
  selectedId: string | null
  onToggleExpandChild: (id: string) => void
  onSelectChild: (id: string) => void
  onEditChild?: (id: string) => void
  onDeleteChild?: (id: string) => void
  onAddMemberChild?: (tenantId: string) => void
  onRemoveMemberChild?: (tenantId: string, memberId: string) => void
}

export function TenantNode({
  tenant,
  children,
  members,
  depth,
  isExpanded,
  isSelected,
  onToggleExpand,
  onSelect,
  onEdit,
  onDelete,
  onAddMember,
  onRemoveMember,
  expandedIds,
  selectedId,
  onToggleExpandChild,
  onSelectChild,
  onEditChild,
  onDeleteChild,
  onAddMemberChild,
  onRemoveMemberChild
}: TenantNodeProps) {
  const hasChildren = children.length > 0
  const paddingLeft = depth * 24

  return (
    <div>
      {/* Node Row */}
      <div
        className={`
          group relative transition-colors
          ${isSelected
            ? 'bg-indigo-50 dark:bg-indigo-950/30'
            : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
          }
        `}
      >
        <div
          className="flex items-center gap-3 px-4 py-3 cursor-pointer"
          style={{ paddingLeft: `${16 + paddingLeft}px` }}
          onClick={onSelect}
        >
          {/* Expand/Collapse Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              if (hasChildren) onToggleExpand()
            }}
            className={`
              flex-shrink-0 w-6 h-6 flex items-center justify-center rounded
              transition-colors
              ${hasChildren
                ? 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                : 'text-transparent'
              }
            `}
          >
            {hasChildren && (
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            )}
          </button>

          {/* Tenant Icon */}
          <div className={`
            flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center
            ${tenant.status === 'active'
              ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
            }
          `}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
            </svg>
          </div>

          {/* Tenant Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                {tenant.name}
              </span>
              {/* Status Badge */}
              <span className={`
                inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
                ${tenant.status === 'active'
                  ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }
              `}>
                {tenant.status}
              </span>
            </div>
            {/* Metrics */}
            <div className="flex items-center gap-4 mt-0.5">
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
                {tenant.memberCount} members
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6.878V6a2.25 2.25 0 012.25-2.25h7.5A2.25 2.25 0 0118 6v.878m-12 0c.235-.083.487-.128.75-.128h10.5c.263 0 .515.045.75.128m-12 0A2.25 2.25 0 004.5 9v.878m13.5-3A2.25 2.25 0 0119.5 9v.878m0 0a2.246 2.246 0 00-.75-.128H5.25c-.263 0-.515.045-.75.128m15 0A2.25 2.25 0 0121 12v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6c0-.98.626-1.813 1.5-2.122" />
                </svg>
                {tenant.applicationCount} apps
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onEdit()
              }}
              className="p-2 text-slate-400 hover:text-indigo-600 dark:text-slate-500 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title="Edit tenant"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete()
              }}
              className="p-2 text-slate-400 hover:text-red-600 dark:text-slate-500 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title="Delete tenant"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </button>
          </div>
        </div>

        {/* Selection indicator */}
        {isSelected && (
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />
        )}
      </div>

      {/* Inline Details Panel */}
      {isSelected && (
        <TenantDetails
          tenant={tenant}
          members={members}
          onAddMember={onAddMember}
          onRemoveMember={onRemoveMember}
          depth={depth}
        />
      )}

      {/* Children */}
      {isExpanded && hasChildren && (
        <div>
          {children.map(child => (
            <TenantNode
              key={child.id}
              tenant={child}
              children={child.children}
              members={members}
              depth={depth + 1}
              isExpanded={expandedIds.has(child.id)}
              isSelected={selectedId === child.id}
              onToggleExpand={() => onToggleExpandChild(child.id)}
              onSelect={() => onSelectChild(child.id)}
              onEdit={() => onEditChild?.(child.id)}
              onDelete={() => onDeleteChild?.(child.id)}
              onAddMember={() => onAddMemberChild?.(child.id)}
              onRemoveMember={(memberId) => onRemoveMemberChild?.(child.id, memberId)}
              expandedIds={expandedIds}
              selectedId={selectedId}
              onToggleExpandChild={onToggleExpandChild}
              onSelectChild={onSelectChild}
              onEditChild={onEditChild}
              onDeleteChild={onDeleteChild}
              onAddMemberChild={onAddMemberChild}
              onRemoveMemberChild={onRemoveMemberChild}
            />
          ))}
        </div>
      )}
    </div>
  )
}
