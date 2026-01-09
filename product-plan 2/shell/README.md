# Application Shell

## Overview

InventoryOps uses a sidebar navigation layout, providing persistent access to all sections while maximizing content area for data-heavy views.

## Components

### AppShell
The root layout component that wraps all pages. Provides:
- Sidebar navigation (collapsible on mobile)
- Main content area
- Responsive behavior across breakpoints

### MainNav
The primary navigation component rendered in the sidebar. Contains:
- Navigation links to all sections
- Section divider between main and utility links
- Active state highlighting

### UserMenu
User account dropdown in the sidebar footer. Contains:
- User avatar or initials
- User name display
- Profile and logout actions

## Navigation Structure

```
├── Dashboard (home)
├── Catalog
├── Purchase Orders
├── Inventory
├── Costs & Payments
├── Inspections
├── ─────────────
├── Settings
└── Help
```

## Layout Pattern

```
┌─────────────────────────────────────────────────────┐
│ ┌──────────┐ ┌────────────────────────────────────┐ │
│ │          │ │                                    │ │
│ │  Sidebar │ │           Content Area             │ │
│ │  (240px) │ │            (fluid)                 │ │
│ │          │ │                                    │ │
│ │  [Nav]   │ │                                    │ │
│ │          │ │                                    │ │
│ │          │ │                                    │ │
│ │  ─────   │ │                                    │ │
│ │  [User]  │ │                                    │ │
│ └──────────┘ └────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

## Responsive Behavior

| Breakpoint | Behavior |
|------------|----------|
| Desktop (1024px+) | Fixed sidebar always visible |
| Tablet (768-1023px) | Collapsible sidebar, starts collapsed |
| Mobile (<768px) | Hamburger menu, sidebar slides in as overlay |

## Design Tokens

- **Active state**: `bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300`
- **Hover state**: `hover:bg-slate-100 dark:hover:bg-slate-700`
- **Sidebar background**: `bg-white dark:bg-slate-900`
- **Border**: `border-slate-200 dark:border-slate-700`

## Usage

```tsx
import { AppShell } from './shell/components'

function App() {
  return (
    <AppShell>
      {/* Page content goes here */}
      <CatalogPage />
    </AppShell>
  )
}
```

## Dependencies

- React 18+
- Tailwind CSS v4
- lucide-react (for icons)
