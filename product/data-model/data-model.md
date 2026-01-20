# Data Model

## Entities

### Application
A SaaS application registered in the platform that tenants can access. Applications have configuration settings, health status, and usage metrics.

### Tenant
A business entity or group of business entities that uses applications. Tenants represent the organizational units that subscribe to and use applications in the platform.

### TenantGroup
A flexible grouping mechanism for organizing tenants. Allows arbitrary grouping of tenants without strict hierarchy, enabling business entities to be organized in multiple ways.

### User
A person who can belong to one or more tenants and access applications. Users go through onboarding workflows and can have different roles across different tenant/application combinations.

### Role
A set of permissions that can be assigned to users within a tenant/application context. Roles define what actions a user can perform within a specific application.

### AccessGrant
The link between a user, tenant, application, and role that defines what they can do. This is the central entity that ties together the access control model.

## Relationships

- Tenant can belong to many TenantGroups (flexible grouping)
- TenantGroup contains many Tenants
- User belongs to many Tenants (multi-tenant membership)
- Tenant has access to many Applications
- Role is scoped to an Application
- AccessGrant links User, Tenant, Application, and Role together
