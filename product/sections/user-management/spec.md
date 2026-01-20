# User Management Specification

## Overview
Manage the full user lifecycle including inviting new users, viewing and editing profiles, and handling deactivation. Users can belong to multiple tenants with different roles, and admins can manage these memberships directly from the user detail panel.

## User Flows
- Browse users in a data table with search and filtering
- Select a user to view their full profile in a side detail panel
- Invite a new user by email, assigning them to one or more tenants with roles
- Edit user profile details (name, email, etc.)
- Add or remove tenant memberships and change roles from the detail panel
- Suspend a user (temporary block) or reactivate them
- Delete a user (with confirmation)

## UI Requirements
- Data table with columns for name, email, status, tenant count, and last login
- Side detail panel showing full profile when a user is selected
- Tenant membership list in detail panel with add/remove and role assignment
- Status badges with visual distinction (Active = green, Suspended = amber, Pending = gray)
- Invite user modal/form with email, tenant selection, and role assignment
- Search and filter by name, email, status, or tenant
- Confirmation dialog for destructive actions (suspend, delete)

## Configuration
- shell: true
