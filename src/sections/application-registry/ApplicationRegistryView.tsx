'use client'

import data from '@/../product/sections/application-registry/data.json'
import { ApplicationRegistry } from './components/ApplicationRegistry'

export default function ApplicationRegistryView() {
  return (
    <ApplicationRegistry
      applications={data.applications}
      tenants={data.tenants}
      healthChecks={data.healthChecks}
      configSettings={data.configSettings}
      auditEvents={data.auditEvents}
      usageMetrics={data.usageMetrics}
      onViewApplication={(id) => console.log('View application:', id)}
      onClosePanel={() => console.log('Close panel')}
      onCreateApplication={() => console.log('Create application')}
      onEditApplication={(id) => console.log('Edit application:', id)}
      onDeleteApplication={(id) => console.log('Delete application:', id)}
      onArchiveApplication={(id) => console.log('Archive application:', id)}
      onChangeStatus={(id, status) => console.log('Change status:', id, status)}
      onAddConfigSetting={(appId, setting) =>
        console.log('Add config setting:', appId, setting)
      }
      onUpdateConfigSetting={(settingId, value) =>
        console.log('Update config setting:', settingId, value)
      }
      onDeleteConfigSetting={(settingId) =>
        console.log('Delete config setting:', settingId)
      }
      onAddTenant={(appId, tenantId) =>
        console.log('Add tenant:', appId, tenantId)
      }
      onRemoveTenant={(appId, tenantId) =>
        console.log('Remove tenant:', appId, tenantId)
      }
    />
  )
}
