// =============================================================================
// Data Types
// =============================================================================

export type PermissionLevel = 'none' | 'view' | 'edit' | 'admin'

export type RoleScope = 'global' | 'tenant'

export type RoleType = 'system' | 'custom'

export interface Application {
  id: string
  name: string
}

export interface RoleMember {
  id: string
  name: string
  email: string
  avatarUrl: string | null
}

export interface RolePermission {
  applicationId: string
  level: PermissionLevel
}

export interface Role {
  id: string
  name: string
  description: string
  scope: RoleScope
  type: RoleType
  createdAt: string
  permissions: RolePermission[]
  members: RoleMember[]
  /** Only present for tenant-scoped roles */
  tenantId?: string
  /** Only present for tenant-scoped roles */
  tenantName?: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface AccessControlProps {
  /** List of all roles */
  roles: Role[]
  /** List of applications for the permission matrix */
  applications: Application[]
  /** Called when user wants to view a role's details */
  onViewRole?: (roleId: string) => void
  /** Called when user wants to edit a role */
  onEditRole?: (roleId: string) => void
  /** Called when user wants to delete a role */
  onDeleteRole?: (roleId: string) => void
  /** Called when user wants to create a new role */
  onCreateRole?: () => void
  /** Called when user changes a permission level in the matrix */
  onUpdatePermission?: (roleId: string, applicationId: string, level: PermissionLevel) => void
  /** Called when user wants to add a member to a role */
  onAddMember?: (roleId: string) => void
  /** Called when user wants to remove a member from a role */
  onRemoveMember?: (roleId: string, memberId: string) => void
}
