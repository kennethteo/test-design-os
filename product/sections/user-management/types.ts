// =============================================================================
// Data Types
// =============================================================================

export interface TenantMembership {
  tenantId: string
  tenantName: string
  role: 'Admin' | 'Manager' | 'Viewer'
}

export interface User {
  id: string
  name: string
  email: string
  status: 'active' | 'suspended' | 'pending'
  lastLogin: string | null
  createdAt: string
  tenantMemberships: TenantMembership[]
}

export interface AvailableTenant {
  id: string
  name: string
}

export interface AvailableRole {
  id: string
  name: string
  description: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface UserManagementProps {
  /** The list of users to display in the table */
  users: User[]
  /** Available tenants for the invite form and membership management */
  availableTenants: AvailableTenant[]
  /** Available roles for assignment */
  availableRoles: AvailableRole[]
  /** Called when user wants to view a user's details */
  onView?: (id: string) => void
  /** Called when user wants to edit a user's profile */
  onEdit?: (id: string) => void
  /** Called when user wants to delete a user */
  onDelete?: (id: string) => void
  /** Called when user wants to suspend a user */
  onSuspend?: (id: string) => void
  /** Called when user wants to reactivate a suspended user */
  onReactivate?: (id: string) => void
  /** Called when user wants to invite a new user */
  onInvite?: () => void
  /** Called when user wants to add a tenant membership */
  onAddMembership?: (userId: string, tenantId: string, role: string) => void
  /** Called when user wants to remove a tenant membership */
  onRemoveMembership?: (userId: string, tenantId: string) => void
  /** Called when user wants to change a membership role */
  onChangeRole?: (userId: string, tenantId: string, newRole: string) => void
}
