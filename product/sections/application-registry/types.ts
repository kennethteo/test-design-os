// =============================================================================
// Data Types
// =============================================================================

export type ApplicationStatus = 'active' | 'maintenance' | 'deprecated'

export type HealthStatus = 'healthy' | 'degraded' | 'down'

export type ConfigSettingType = 'env' | 'feature_flag'

export type AuditAction =
  | 'created'
  | 'config_updated'
  | 'status_changed'
  | 'tenant_added'
  | 'tenant_removed'

export interface Application {
  id: string
  name: string
  description: string
  url: string
  healthEndpoint: string
  status: ApplicationStatus
  healthStatus: HealthStatus
  lastHealthCheck: string
  responseTimeMs: number | null
  createdAt: string
  updatedAt: string
  tenantIds: string[]
  tags: string[]
}

export interface Tenant {
  id: string
  name: string
}

export interface HealthCheck {
  id: string
  applicationId: string
  status: HealthStatus
  responseTimeMs: number | null
  checkedAt: string
  errorMessage?: string
}

export interface ConfigSetting {
  id: string
  applicationId: string
  key: string
  value: string
  type: ConfigSettingType
  isSecret: boolean
}

export interface AuditEvent {
  id: string
  applicationId: string
  action: AuditAction
  description: string
  performedBy: string
  performedAt: string
}

export interface UsageMetric {
  applicationId: string
  date: string
  requests: number
  activeUsers: number
  errorRate: number
}

// =============================================================================
// Component Props
// =============================================================================

export interface ApplicationRegistryProps {
  /** List of applications to display */
  applications: Application[]
  /** Reference list of tenants for displaying tenant names */
  tenants: Tenant[]
  /** Health check history for applications */
  healthChecks: HealthCheck[]
  /** Configuration settings for applications */
  configSettings: ConfigSetting[]
  /** Audit event history for applications */
  auditEvents: AuditEvent[]
  /** Usage metrics for charts and analytics */
  usageMetrics: UsageMetric[]

  // View callbacks
  /** Called when user wants to view application details */
  onViewApplication?: (id: string) => void
  /** Called when user closes the detail panel */
  onClosePanel?: () => void

  // CRUD callbacks
  /** Called when user wants to create a new application */
  onCreateApplication?: () => void
  /** Called when user wants to edit an application */
  onEditApplication?: (id: string) => void
  /** Called when user wants to delete an application */
  onDeleteApplication?: (id: string) => void
  /** Called when user wants to archive an application */
  onArchiveApplication?: (id: string) => void

  // Status callbacks
  /** Called when user changes application status (active/maintenance/deprecated) */
  onChangeStatus?: (id: string, status: ApplicationStatus) => void

  // Config callbacks
  /** Called when user adds a new config setting */
  onAddConfigSetting?: (applicationId: string, setting: Omit<ConfigSetting, 'id' | 'applicationId'>) => void
  /** Called when user updates a config setting */
  onUpdateConfigSetting?: (settingId: string, value: string) => void
  /** Called when user deletes a config setting */
  onDeleteConfigSetting?: (settingId: string) => void

  // Tenant callbacks
  /** Called when user adds a tenant to an application */
  onAddTenant?: (applicationId: string, tenantId: string) => void
  /** Called when user removes a tenant from an application */
  onRemoveTenant?: (applicationId: string, tenantId: string) => void
}
