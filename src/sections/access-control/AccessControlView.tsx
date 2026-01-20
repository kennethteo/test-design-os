import data from '@/../product/sections/access-control/data.json'
import { AccessControl } from './components/AccessControl'

export default function AccessControlView() {
  return (
    <AccessControl
      roles={data.roles}
      applications={data.applications}
      onViewRole={(id) => console.log('View role:', id)}
      onEditRole={(id) => console.log('Edit role:', id)}
      onDeleteRole={(id) => console.log('Delete role:', id)}
      onCreateRole={() => console.log('Create new role')}
      onUpdatePermission={(roleId, appId, level) =>
        console.log('Update permission:', { roleId, appId, level })
      }
      onAddMember={(roleId) => console.log('Add member to role:', roleId)}
      onRemoveMember={(roleId, memberId) =>
        console.log('Remove member from role:', { roleId, memberId })
      }
    />
  )
}
