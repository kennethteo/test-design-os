# Dashboard & Visibility Specification

## Overview
A centralized dashboard showing personalized access summaries for all users, with platform-wide metrics visible to admins. Includes a comprehensive activity feed with search and filtering capabilities for tracking access events and changes across the system.

## User Flows
- View personal access summary (my apps, roles, tenants)
- View platform-wide metrics (admins only: total users, apps, tenants)
- Browse the chronological activity feed
- Search the activity log by keyword
- Filter activity by user, app, tenant, action type, or date range
- Click an activity item to see event details

## UI Requirements
- Summary cards showing key metrics (role-based: personal vs. platform-wide)
- Chronological activity feed with event cards
- Search bar for text search across activity
- Filter controls for user, app, tenant, action type, and date range
- Visual distinction between different event types (login, access, permission change, etc.)

## Configuration
- shell: true
