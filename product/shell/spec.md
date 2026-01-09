# Application Shell Specification

## Overview
InventoryOps uses a sidebar navigation layout, providing persistent access to all sections while maximizing content area for data-heavy views. The sidebar includes main navigation, utility links (Settings, Help), and a user menu.

## Navigation Structure
- **Dashboard** → Home view with overview metrics and recent activity
- **Catalog** → Products and suppliers management
- **Purchase Orders** → PO creation and tracking
- **Inventory** → Pipeline stages and batch tracking
- **Transfers** → Shipment tracking between locations
- **Costs & Payments** → Cost allocation and landed cost calculation
- **Inspections** → QC records and defect tracking
- *(divider)*
- **Settings** → Application settings
- **Help** → Documentation and support

## User Menu
Located at the bottom of the sidebar. Displays:
- User avatar (or initials fallback)
- User name
- Logout action

Clicking the user area opens a dropdown with profile and logout options.

## Layout Pattern
**Sidebar + Content Area**
- Sidebar: Fixed width (240px on desktop)
- Content: Fluid, fills remaining viewport width
- Header within content area for page title and actions

## Responsive Behavior
- **Desktop (1024px+):** Fixed sidebar always visible, content area fills remaining width
- **Tablet (768px-1023px):** Collapsible sidebar with toggle button, starts collapsed
- **Mobile (<768px):** Hamburger menu in header, sidebar slides in as overlay from left

## Design Notes
- Active nav item highlighted with indigo background
- Hover states use subtle indigo tint
- Sidebar background uses slate-900 in dark mode, white in light mode
- User menu pinned to bottom of sidebar
- Icons from lucide-react for consistency
