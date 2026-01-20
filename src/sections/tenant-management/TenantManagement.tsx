import data from '@/../product/sections/tenant-management/data.json'
import { TenantTree } from './components/TenantTree'

export default function TenantManagementPreview() {
  return (
    <TenantTree
      tenants={data.tenants}
      members={data.members}
      onView={(id) => console.log('View tenant:', id)}
      onEdit={(id) => console.log('Edit tenant:', id)}
      onDelete={(id) => console.log('Delete tenant:', id)}
      onCreate={() => console.log('Create new tenant')}
      onAddMember={(tenantId) => console.log('Add member to tenant:', tenantId)}
      onRemoveMember={(tenantId, memberId) => console.log('Remove member:', memberId, 'from tenant:', tenantId)}
    />
  )
}
