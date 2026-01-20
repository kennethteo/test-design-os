# Tenant Management Specification

## Overview
Manage companies and organizations as tenants with support for parent-child hierarchies (e.g., parent companies with subsidiaries). Users can create, view, edit, and delete tenants, manage their members, and see usage metrics at a glance.

## User Flows
- Browse tenants in a hierarchical tree view showing parent-child relationships
- Expand a tenant inline to view full details (description, status, contacts, member count, app count)
- Create a new tenant, optionally assigning it as a child of an existing tenant
- Edit tenant details including name, description, status, and primary contact
- Delete a tenant (with confirmation)
- Add or remove users as members of a tenant

## UI Requirements
- Tree view displaying tenant hierarchy with expand/collapse
- Inline expansion panel showing tenant details when a node is selected
- Create/edit form with fields for name, description, status, parent tenant, and primary contact
- Member list within the expanded view with add/remove actions
- Search/filter to find tenants by name
- Visual indicators for tenant status (active/inactive)
- Display metrics: member count and connected application count per tenant

## Configuration
- shell: true
