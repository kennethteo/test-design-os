# Application Shell Specification

## Overview
The Tech Dev Platform uses a sidebar navigation pattern optimized for enterprise admin workflows. The persistent left sidebar provides access to all main sections, with the user menu anchored at the bottom. Dashboard & Visibility is the default landing view.

## Navigation Structure
- Dashboard (default) → Dashboard & Visibility section
- Applications → Application Registry section
- Tenants → Tenant Management section
- Access Control → Access Control section
- Users → User Management section
- ---
- Settings → Platform configuration
- Help → Documentation and support

## User Menu
Located at the bottom of the sidebar. Contains:
- User avatar (initials fallback if no image)
- User display name
- Logout button

## Layout Pattern
Sidebar navigation with:
- Fixed-width sidebar (256px on desktop)
- Collapsible on desktop (icon-only mode)
- Main content area fills remaining width
- Content area scrolls independently

## Responsive Behavior
- **Desktop (1024px+):** Full sidebar visible, collapsible to icon-only mode
- **Tablet (768px-1023px):** Sidebar starts collapsed, expandable on hover/click
- **Mobile (<768px):** Sidebar hidden, accessible via hamburger menu in header

## Design Notes
- Active nav item highlighted with indigo accent
- Hover states use subtle slate background
- Section icons from lucide-react for visual clarity
- Smooth transitions on collapse/expand (200ms)
- Light and dark mode supported throughout
