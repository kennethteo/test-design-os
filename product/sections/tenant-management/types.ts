// =============================================================================
// Data Types
// =============================================================================

export interface PrimaryContact {
  name: string
  email: string
  phone: string
}

export interface Tenant {
  id: string
  name: string
  description: string
  status: 'active' | 'inactive'
  parentId: string | null
  primaryContact: PrimaryContact
  memberCount: number
  applicationCount: number
  createdAt: string
}

export interface Member {
  id: string
  name: string
  email: string
  role: 'Admin' | 'Manager' | 'Viewer'
  joinedAt: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface TenantManagementProps {
  /** The list of tenants to display in the tree view */
  tenants: Tenant[]
  /** Sample members to display when a tenant is expanded */
  members: Member[]
  /** Called when user wants to view a tenant's details */
  onView?: (id: string) => void
  /** Called when user wants to edit a tenant */
  onEdit?: (id: string) => void
  /** Called when user wants to delete a tenant */
  onDelete?: (id: string) => void
  /** Called when user wants to create a new tenant */
  onCreate?: () => void
  /** Called when user wants to add a member to a tenant */
  onAddMember?: (tenantId: string) => void
  /** Called when user wants to remove a member from a tenant */
  onRemoveMember?: (tenantId: string, memberId: string) => void
}
