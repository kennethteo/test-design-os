import data from '@/../product/sections/user-management/data.json'
import { UserTable } from './components/UserTable'

export default function UserManagementPreview() {
  return (
    <UserTable
      users={data.users}
      availableTenants={data.availableTenants}
      availableRoles={data.availableRoles}
      onView={(id) => console.log('View user:', id)}
      onEdit={(id) => console.log('Edit user:', id)}
      onDelete={(id) => console.log('Delete user:', id)}
      onSuspend={(id) => console.log('Suspend user:', id)}
      onReactivate={(id) => console.log('Reactivate user:', id)}
      onInvite={() => console.log('Invite new user')}
      onAddMembership={(userId, tenantId, role) => console.log('Add membership:', userId, tenantId, role)}
      onRemoveMembership={(userId, tenantId) => console.log('Remove membership:', userId, tenantId)}
      onChangeRole={(userId, tenantId, newRole) => console.log('Change role:', userId, tenantId, newRole)}
    />
  )
}
