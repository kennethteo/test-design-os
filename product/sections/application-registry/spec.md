# Application Registry Specification

## Overview
A central registry for managing all SaaS applications in the platform. Admins can register, configure, and monitor applications with full CRUD capabilities, health monitoring, and detailed usage analytics.

## User Flows
- View all applications in table or card view (toggleable)
- Register a new application with metadata, URLs, and initial configuration
- View application details in a slide-out panel (info, tenants, metrics, config, audit)
- Edit application settings and configuration (env vars, feature flags)
- Set manual status (active, maintenance, deprecated)
- View automated health check results (up/down monitoring)
- Delete/archive an application

## UI Requirements
- List view with toggle between table and card layouts
- Slide-out panel for application details (tabbed: Overview, Tenants, Metrics, Config, Audit)
- Health status badges (combining manual status + auto health)
- Create/edit forms for application registration and configuration
- Search and filter capabilities on the list view
- Usage metrics visualization (charts or sparklines)

## Configuration
- shell: true
