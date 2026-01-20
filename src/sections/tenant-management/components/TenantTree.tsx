'use client'

import { useState, useMemo } from 'react'
import type { TenantManagementProps, Tenant } from '@/../product/sections/tenant-management/types'
import { TenantNode } from './TenantNode'

// Build a tree structure from flat tenant array
interface TenantTreeNode extends Tenant {
  children: TenantTreeNode[]
}

function buildTree(tenants: Tenant[]): TenantTreeNode[] {
  const map = new Map<string, TenantTreeNode>()
  const roots: TenantTreeNode[] = []

  // First pass: create nodes
  tenants.forEach(tenant => {
    map.set(tenant.id, { ...tenant, children: [] })
  })

  // Second pass: build hierarchy
  tenants.forEach(tenant => {
    const node = map.get(tenant.id)!
    if (tenant.parentId && map.has(tenant.parentId)) {
      map.get(tenant.parentId)!.children.push(node)
    } else {
      roots.push(node)
    }
  })

  return roots
}

export function TenantTree({
  tenants,
  members,
  onView,
  onEdit,
  onDelete,
  onCreate,
  onAddMember,
  onRemoveMember
}: TenantManagementProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
  const [selectedId, setSelectedId] = useState<string | null>(null)

  // Filter tenants by search query
  const filteredTenants = useMemo(() => {
    if (!searchQuery.trim()) return tenants
    const query = searchQuery.toLowerCase()
    return tenants.filter(t =>
      t.name.toLowerCase().includes(query) ||
      t.description.toLowerCase().includes(query) ||
      t.primaryContact.name.toLowerCase().includes(query)
    )
  }, [tenants, searchQuery])

  // Build tree from filtered tenants
  const tree = useMemo(() => buildTree(filteredTenants), [filteredTenants])

  const toggleExpand = (id: string) => {
    setExpandedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const handleSelect = (id: string) => {
    setSelectedId(prev => prev === id ? null : id)
    onView?.(id)
  }

  // Stats
  const totalTenants = tenants.length
  const activeTenants = tenants.filter(t => t.status === 'active').length

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
                Tenant Management
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {totalTenants} tenants · {activeTenants} active
              </p>
            </div>
            <button
              onClick={() => onCreate?.()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              New Tenant
            </button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="text"
            placeholder="Search tenants by name, description, or contact..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      {/* Tree View */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          {tree.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <svg className="w-6 h-6 text-slate-400 dark:text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                </svg>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {searchQuery ? 'No tenants match your search' : 'No tenants yet'}
              </p>
              {!searchQuery && (
                <button
                  onClick={() => onCreate?.()}
                  className="mt-4 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
                >
                  Create your first tenant
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {tree.map(node => (
                <TenantNode
                  key={node.id}
                  tenant={node}
                  children={node.children}
                  members={members}
                  depth={0}
                  isExpanded={expandedIds.has(node.id)}
                  isSelected={selectedId === node.id}
                  onToggleExpand={() => toggleExpand(node.id)}
                  onSelect={() => handleSelect(node.id)}
                  onEdit={() => onEdit?.(node.id)}
                  onDelete={() => onDelete?.(node.id)}
                  onAddMember={() => onAddMember?.(node.id)}
                  onRemoveMember={(memberId) => onRemoveMember?.(node.id, memberId)}
                  expandedIds={expandedIds}
                  selectedId={selectedId}
                  onToggleExpandChild={toggleExpand}
                  onSelectChild={handleSelect}
                  onEditChild={onEdit}
                  onDeleteChild={onDelete}
                  onAddMemberChild={onAddMember}
                  onRemoveMemberChild={onRemoveMember}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
