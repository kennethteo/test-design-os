'use client'

import { useState } from 'react'
import {
  X,
  ExternalLink,
  Pencil,
  Trash2,
  Archive,
  Clock,
  Users,
  Activity,
  Settings,
  History,
  Plus,
  Eye,
  EyeOff,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react'
import type {
  Application,
  ApplicationStatus,
  Tenant,
  HealthCheck,
  ConfigSetting,
  AuditEvent,
  UsageMetric,
} from '@/../product/sections/application-registry/types'
import { StatusBadge } from './StatusBadge'

type TabId = 'overview' | 'tenants' | 'metrics' | 'config' | 'audit'

interface ApplicationDetailPanelProps {
  application: Application
  tenants: Tenant[]
  healthChecks: HealthCheck[]
  configSettings: ConfigSetting[]
  auditEvents: AuditEvent[]
  usageMetrics: UsageMetric[]
  getTenantName: (id: string) => string
  onClose?: () => void
  onEdit?: () => void
  onDelete?: () => void
  onArchive?: () => void
  onChangeStatus?: (status: ApplicationStatus) => void
  onAddConfigSetting?: (setting: Omit<ConfigSetting, 'id' | 'applicationId'>) => void
  onUpdateConfigSetting?: (settingId: string, value: string) => void
  onDeleteConfigSetting?: (settingId: string) => void
  onAddTenant?: (tenantId: string) => void
  onRemoveTenant?: (tenantId: string) => void
}

const tabs: { id: TabId; label: string; icon: typeof Activity }[] = [
  { id: 'overview', label: 'Overview', icon: Activity },
  { id: 'tenants', label: 'Tenants', icon: Users },
  { id: 'metrics', label: 'Metrics', icon: Activity },
  { id: 'config', label: 'Config', icon: Settings },
  { id: 'audit', label: 'Audit', icon: History },
]

export function ApplicationDetailPanel({
  application,
  tenants,
  healthChecks,
  configSettings,
  auditEvents,
  usageMetrics,
  getTenantName,
  onClose,
  onEdit,
  onDelete,
  onArchive,
  onChangeStatus,
  onAddConfigSetting,
  onUpdateConfigSetting,
  onDeleteConfigSetting,
  onAddTenant,
  onRemoveTenant,
}: ApplicationDetailPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>('overview')
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({})

  const envVars = configSettings.filter((cs) => cs.type === 'env')
  const featureFlags = configSettings.filter((cs) => cs.type === 'feature_flag')

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-2xl overflow-y-auto bg-white shadow-2xl dark:bg-slate-900 sm:w-[600px]">
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-start justify-between p-6">
            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center gap-3">
                <h2 className="truncate text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {application.name}
                </h2>
                <StatusBadge status={application.status} />
              </div>
              <a
                href={application.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                {application.url}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <button
              onClick={onClose}
              className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 overflow-x-auto px-6 pb-0">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                      : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Description */}
              <div>
                <h3 className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Description
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {application.description}
                </p>
              </div>

              {/* Health Status */}
              <div>
                <h3 className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Health Status
                </h3>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-3 w-3 rounded-full ${
                          application.healthStatus === 'healthy'
                            ? 'bg-emerald-500'
                            : application.healthStatus === 'degraded'
                            ? 'bg-amber-500'
                            : 'bg-red-500'
                        }`}
                      />
                      <span className="font-medium capitalize text-slate-900 dark:text-slate-100">
                        {application.healthStatus}
                      </span>
                    </div>
                    {application.responseTimeMs !== null && (
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        {application.responseTimeMs}ms response time
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Last checked: {formatDate(application.lastHealthCheck)}
                  </p>
                </div>

                {/* Recent Health Checks */}
                {healthChecks.length > 0 && (
                  <div className="mt-3">
                    <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
                      Recent checks
                    </p>
                    <div className="flex gap-1">
                      {healthChecks.slice(0, 10).map((hc) => (
                        <div
                          key={hc.id}
                          title={`${hc.status} - ${formatDate(hc.checkedAt)}`}
                          className={`h-6 w-2 rounded-sm ${
                            hc.status === 'healthy'
                              ? 'bg-emerald-500'
                              : hc.status === 'degraded'
                              ? 'bg-amber-500'
                              : 'bg-red-500'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Status Actions */}
              <div>
                <h3 className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                  Status
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(['active', 'maintenance', 'deprecated'] as ApplicationStatus[]).map(
                    (status) => (
                      <button
                        key={status}
                        onClick={() => onChangeStatus?.(status)}
                        className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
                          application.status === status
                            ? status === 'active'
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                              : status === 'maintenance'
                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                              : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
                        }`}
                      >
                        {status}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Tags */}
              {application.tags.length > 0 && (
                <div>
                  <h3 className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {application.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Metadata */}
              <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
                <div className="grid gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Created</span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {formatDate(application.createdAt)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Updated</span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {formatDate(application.updatedAt)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Health Endpoint</span>
                    <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                      {application.healthEndpoint}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tenants Tab */}
          {activeTab === 'tenants' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {application.tenantIds.length} tenants have access
                </p>
                <button
                  onClick={() => onAddTenant?.('')}
                  className="flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  <Plus className="h-4 w-4" />
                  Add Tenant
                </button>
              </div>

              {application.tenantIds.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 py-8 text-center dark:border-slate-700">
                  <Users className="mx-auto mb-2 h-8 w-8 text-slate-400" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No tenants have access yet
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-700 dark:border-slate-700">
                  {application.tenantIds.map((tenantId) => (
                    <div
                      key={tenantId}
                      className="flex items-center justify-between p-3"
                    >
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {getTenantName(tenantId)}
                      </span>
                      <button
                        onClick={() => onRemoveTenant?.(tenantId)}
                        className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Metrics Tab */}
          {activeTab === 'metrics' && (
            <div className="space-y-6">
              {usageMetrics.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 py-8 text-center dark:border-slate-700">
                  <Activity className="mx-auto mb-2 h-8 w-8 text-slate-400" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No usage metrics available
                  </p>
                </div>
              ) : (
                <>
                  {/* Summary Cards */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Total Requests (Today)
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                        {formatNumber(usageMetrics[0]?.requests || 0)}
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Active Users
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                        {formatNumber(usageMetrics[0]?.activeUsers || 0)}
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Error Rate
                      </p>
                      <p
                        className={`mt-1 text-2xl font-semibold ${
                          (usageMetrics[0]?.errorRate || 0) < 1
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {usageMetrics[0]?.errorRate || 0}%
                      </p>
                    </div>
                  </div>

                  {/* Simple Sparkline */}
                  <div>
                    <h3 className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                      Request Trend (Last 5 days)
                    </h3>
                    <div className="flex h-24 items-end gap-2">
                      {usageMetrics.slice(0, 5).reverse().map((metric, i) => {
                        const max = Math.max(...usageMetrics.map((m) => m.requests))
                        const height = (metric.requests / max) * 100
                        return (
                          <div
                            key={i}
                            className="flex-1 rounded-t bg-indigo-500 dark:bg-indigo-400"
                            style={{ height: `${height}%` }}
                            title={`${metric.date}: ${formatNumber(metric.requests)} requests`}
                          />
                        )
                      })}
                    </div>
                    <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                      {usageMetrics.slice(0, 5).reverse().map((metric) => (
                        <span key={metric.date}>
                          {new Date(metric.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Config Tab */}
          {activeTab === 'config' && (
            <div className="space-y-6">
              {/* Environment Variables */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Environment Variables
                  </h3>
                  <button
                    onClick={() =>
                      onAddConfigSetting?.({
                        key: '',
                        value: '',
                        type: 'env',
                        isSecret: false,
                      })
                    }
                    className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                  >
                    <Plus className="h-4 w-4" />
                    Add Variable
                  </button>
                </div>
                {envVars.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No environment variables configured
                  </p>
                ) : (
                  <div className="space-y-2">
                    {envVars.map((setting) => (
                      <div
                        key={setting.id}
                        className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/50"
                      >
                        <code className="flex-shrink-0 font-mono text-sm text-slate-700 dark:text-slate-300">
                          {setting.key}
                        </code>
                        <span className="text-slate-300 dark:text-slate-600">=</span>
                        <code className="flex-1 truncate font-mono text-sm text-slate-500 dark:text-slate-400">
                          {setting.isSecret && !showSecrets[setting.id]
                            ? '••••••••'
                            : setting.value}
                        </code>
                        {setting.isSecret && (
                          <button
                            onClick={() =>
                              setShowSecrets((prev) => ({
                                ...prev,
                                [setting.id]: !prev[setting.id],
                              }))
                            }
                            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                          >
                            {showSecrets[setting.id] ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Feature Flags */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Feature Flags
                  </h3>
                  <button
                    onClick={() =>
                      onAddConfigSetting?.({
                        key: '',
                        value: 'false',
                        type: 'feature_flag',
                        isSecret: false,
                      })
                    }
                    className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
                  >
                    <Plus className="h-4 w-4" />
                    Add Flag
                  </button>
                </div>
                {featureFlags.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No feature flags configured
                  </p>
                ) : (
                  <div className="space-y-2">
                    {featureFlags.map((flag) => (
                      <div
                        key={flag.id}
                        className="flex items-center justify-between rounded-lg border border-slate-200 p-3 dark:border-slate-700"
                      >
                        <code className="font-mono text-sm text-slate-700 dark:text-slate-300">
                          {flag.key}
                        </code>
                        <button
                          onClick={() =>
                            onUpdateConfigSetting?.(
                              flag.id,
                              flag.value === 'true' ? 'false' : 'true'
                            )
                          }
                          className={`transition-colors ${
                            flag.value === 'true'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-slate-400'
                          }`}
                        >
                          {flag.value === 'true' ? (
                            <ToggleRight className="h-6 w-6" />
                          ) : (
                            <ToggleLeft className="h-6 w-6" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Audit Tab */}
          {activeTab === 'audit' && (
            <div className="space-y-4">
              {auditEvents.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 py-8 text-center dark:border-slate-700">
                  <History className="mx-auto mb-2 h-8 w-8 text-slate-400" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No audit history available
                  </p>
                </div>
              ) : (
                <div className="relative">
                  <div className="absolute left-4 top-0 h-full w-px bg-slate-200 dark:bg-slate-700" />
                  <div className="space-y-4">
                    {auditEvents.map((event) => (
                      <div key={event.id} className="relative flex gap-4 pl-8">
                        <div className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full border-2 border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900" />
                        <div className="flex-1 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                          <p className="text-sm text-slate-700 dark:text-slate-300">
                            {event.description}
                          </p>
                          <div className="mt-2 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                            <span>{event.performedBy}</span>
                            <span>•</span>
                            <span>{formatDate(event.performedAt)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 border-t border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex justify-between">
            <button
              onClick={onDelete}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
            <div className="flex gap-2">
              <button
                onClick={onArchive}
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <Archive className="h-4 w-4" />
                Archive
              </button>
              <button
                onClick={onEdit}
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                <Pencil className="h-4 w-4" />
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
