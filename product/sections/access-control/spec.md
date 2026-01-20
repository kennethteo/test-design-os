# Access Control Specification

## Overview
Manage roles and permissions that control which users can access which applications within tenants. Supports both system-wide global roles and tenant-specific custom roles, with fine-grained permission levels per application.

## User Flows
- Browse roles in a list view, filter by global vs. tenant-specific
- View/edit a role's details, including name, description, and assigned permissions
- Open the permission matrix to see roles vs. applications at a glance
- Toggle permissions (view, edit, admin, etc.) for each role-application pair
- Add or remove users from a role via the role detail panel
- Create new custom roles for a tenant
- Edit or delete custom roles (system roles are protected)

## UI Requirements
- Roles list view with tabs or filter for Global / Tenant roles
- Permission matrix view (grid: roles × applications, cells show permission level)
- Role detail panel showing permissions and member list
- Quick-assign modal for adding users to a role
- Visual distinction for system roles (Admin, Member, Viewer) vs. custom roles
- Permission level selector (e.g., None, View, Edit, Admin)

## Configuration
- shell: true
