'use client'

import { useState, useMemo } from 'react'
import {
  Search,
  Plus,
  LayoutGrid,
  List,
  Filter,
  X,
} from 'lucide-react'
import type { ApplicationRegistryProps, Application } from '@/../product/sections/application-registry/types'
import { ApplicationCard } from './ApplicationCard'
import { ApplicationTableRow } from './ApplicationTableRow'
import { ApplicationDetailPanel } from './ApplicationDetailPanel'

type ViewMode = 'grid' | 'table'
type StatusFilter = 'all' | 'active' | 'maintenance' | 'deprecated'
type HealthFilter = 'all' | 'healthy' | 'degraded' | 'down'

export function ApplicationRegistry({
  applications,
  tenants,
  healthChecks,
  configSettings,
  auditEvents,
  usageMetrics,
  onViewApplication,
  onClosePanel,
  onCreateApplication,
  onEditApplication,
  onDeleteApplication,
  onArchiveApplication,
  onChangeStatus,
  onAddConfigSetting,
  onUpdateConfigSetting,
  onDeleteConfigSetting,
  onAddTenant,
  onRemoveTenant,
}: ApplicationRegistryProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [healthFilter, setHealthFilter] = useState<HealthFilter>('all')
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null)

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesStatus = statusFilter === 'all' || app.status === statusFilter
      const matchesHealth = healthFilter === 'all' || app.healthStatus === healthFilter

      return matchesSearch && matchesStatus && matchesHealth
    })
  }, [applications, searchQuery, statusFilter, healthFilter])

  const selectedApp = selectedAppId
    ? applications.find((app) => app.id === selectedAppId)
    : null

  const handleSelectApp = (id: string) => {
    setSelectedAppId(id)
    onViewApplication?.(id)
  }

  const handleClosePanel = () => {
    setSelectedAppId(null)
    onClosePanel?.()
  }

  const getTenantName = (tenantId: string) => {
    return tenants.find((t) => t.id === tenantId)?.name || tenantId
  }

  const getAppHealthChecks = (appId: string) => {
    return healthChecks.filter((hc) => hc.applicationId === appId)
  }

  const getAppConfigSettings = (appId: string) => {
    return configSettings.filter((cs) => cs.applicationId === appId)
  }

  const getAppAuditEvents = (appId: string) => {
    return auditEvents.filter((ae) => ae.applicationId === appId)
  }

  const getAppUsageMetrics = (appId: string) => {
    return usageMetrics.filter((um) => um.applicationId === appId)
  }

  const activeFiltersCount =
    (statusFilter !== 'all' ? 1 : 0) + (healthFilter !== 'all' ? 1 : 0)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
            Applications
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Manage and monitor your application landscape
          </p>
        </div>

        {/* Toolbar */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search applications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400"
            />
          </div>

          <div className="flex items-center gap-3">
            {/* Filters */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                  className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-8 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="deprecated">Deprecated</option>
                </select>
                <Filter className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>

              <div className="relative">
                <select
                  value={healthFilter}
                  onChange={(e) => setHealthFilter(e.target.value as HealthFilter)}
                  className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-8 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <option value="all">All Health</option>
                  <option value="healthy">Healthy</option>
                  <option value="degraded">Degraded</option>
                  <option value="down">Down</option>
                </select>
                <Filter className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>

              {activeFiltersCount > 0 && (
                <button
                  onClick={() => {
                    setStatusFilter('all')
                    setHealthFilter('all')
                  }}
                  className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  Clear ({activeFiltersCount})
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* View Toggle */}
            <div className="flex items-center rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
              <button
                onClick={() => setViewMode('grid')}
                className={`rounded-md p-1.5 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`rounded-md p-1.5 transition-colors ${
                  viewMode === 'table'
                    ? 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>

            {/* Create Button */}
            <button
              onClick={onCreateApplication}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Application</span>
            </button>
          </div>
        </div>

        {/* Results Count */}
        <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
          {filteredApplications.length} of {applications.length} applications
        </p>

        {/* Grid View */}
        {viewMode === 'grid' && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredApplications.map((app) => (
              <ApplicationCard
                key={app.id}
                application={app}
                tenantCount={app.tenantIds.length}
                isSelected={selectedAppId === app.id}
                onClick={() => handleSelectApp(app.id)}
              />
            ))}
          </div>
        )}

        {/* Table View */}
        {viewMode === 'table' && (
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Application
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Health
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 md:table-cell">
                    Tenants
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 lg:table-cell">
                    Response
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredApplications.map((app) => (
                  <ApplicationTableRow
                    key={app.id}
                    application={app}
                    tenantCount={app.tenantIds.length}
                    isSelected={selectedAppId === app.id}
                    onClick={() => handleSelectApp(app.id)}
                    onEdit={() => onEditApplication?.(app.id)}
                    onDelete={() => onDeleteApplication?.(app.id)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Empty State */}
        {filteredApplications.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white py-12 dark:border-slate-700 dark:bg-slate-800">
            <div className="mb-4 rounded-full bg-slate-100 p-3 dark:bg-slate-700">
              <Search className="h-6 w-6 text-slate-400" />
            </div>
            <h3 className="mb-1 text-sm font-medium text-slate-900 dark:text-slate-100">
              No applications found
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>

      {/* Detail Panel */}
      {selectedApp && (
        <ApplicationDetailPanel
          application={selectedApp}
          tenants={tenants}
          healthChecks={getAppHealthChecks(selectedApp.id)}
          configSettings={getAppConfigSettings(selectedApp.id)}
          auditEvents={getAppAuditEvents(selectedApp.id)}
          usageMetrics={getAppUsageMetrics(selectedApp.id)}
          getTenantName={getTenantName}
          onClose={handleClosePanel}
          onEdit={() => onEditApplication?.(selectedApp.id)}
          onDelete={() => onDeleteApplication?.(selectedApp.id)}
          onArchive={() => onArchiveApplication?.(selectedApp.id)}
          onChangeStatus={(status) => onChangeStatus?.(selectedApp.id, status)}
          onAddConfigSetting={(setting) => onAddConfigSetting?.(selectedApp.id, setting)}
          onUpdateConfigSetting={onUpdateConfigSetting}
          onDeleteConfigSetting={onDeleteConfigSetting}
          onAddTenant={(tenantId) => onAddTenant?.(selectedApp.id, tenantId)}
          onRemoveTenant={(tenantId) => onRemoveTenant?.(selectedApp.id, tenantId)}
        />
      )}
    </div>
  )
}
