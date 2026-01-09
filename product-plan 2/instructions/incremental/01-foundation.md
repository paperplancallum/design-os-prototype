# Milestone 1: Foundation

## Objective

Set up the project foundation including design tokens, TypeScript types, and the application shell.

## Prerequisites

- Node.js 18+
- React 18+
- Tailwind CSS v4
- TypeScript 5+
- lucide-react (for icons)

## Tasks

### 1. Project Setup

Create a new React project with your preferred tooling (Vite, Next.js, etc.):

```bash
npm create vite@latest inventoryops -- --template react-ts
cd inventoryops
npm install
npm install tailwindcss lucide-react
```

### 2. Design Tokens

Copy design system files from `design-system/`:

- `tokens.css` — CSS custom properties
- `tailwind-colors.md` — Color usage reference
- `fonts.md` — Typography setup

Add Google Fonts to your HTML:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### 3. TypeScript Types

Copy `data-model/types.ts` to your project. This contains all entity interfaces.

### 4. Application Shell

Copy shell components from `shell/`:

- `AppShell.tsx`
- `MainNav.tsx`
- `UserMenu.tsx`
- `index.ts`

Install lucide-react if not already installed:

```bash
npm install lucide-react
```

### 5. Navigation Configuration

Set up navigation items for the shell:

```typescript
import {
  LayoutDashboard,
  Package,
  FileText,
  Boxes,
  DollarSign,
  ClipboardCheck,
  Settings,
  HelpCircle,
} from 'lucide-react'

const navigationItems = [
  { label: 'Dashboard', href: '/', icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: 'Catalog', href: '/catalog', icon: <Package className="w-5 h-5" /> },
  { label: 'Purchase Orders', href: '/purchase-orders', icon: <FileText className="w-5 h-5" /> },
  { label: 'Inventory', href: '/inventory', icon: <Boxes className="w-5 h-5" /> },
  { label: 'Costs & Payments', href: '/costs', icon: <DollarSign className="w-5 h-5" /> },
  { label: 'Inspections', href: '/inspections', icon: <ClipboardCheck className="w-5 h-5" /> },
]

const utilityItems = [
  { label: 'Settings', href: '/settings', icon: <Settings className="w-5 h-5" /> },
  { label: 'Help', href: '/help', icon: <HelpCircle className="w-5 h-5" /> },
]
```

### 6. Routing

Set up your routing solution (React Router, Next.js pages, etc.):

```
/                    → Dashboard
/catalog             → Catalog section
/purchase-orders     → Purchase Orders section
/inventory           → Inventory section
/costs               → Costs & Payments section
/inspections         → Inspections section
/settings            → Settings page
/help                → Help page
```

### 7. Dark Mode

Implement dark mode toggle. The components use Tailwind's `dark:` variants.

Option 1: System preference
```typescript
// Detect system preference
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
document.documentElement.classList.toggle('dark', prefersDark)
```

Option 2: Manual toggle with localStorage
```typescript
const [isDark, setIsDark] = useState(
  localStorage.getItem('theme') === 'dark'
)

useEffect(() => {
  document.documentElement.classList.toggle('dark', isDark)
  localStorage.setItem('theme', isDark ? 'dark' : 'light')
}, [isDark])
```

## Verification

- [ ] Project runs without errors
- [ ] Shell displays with sidebar navigation
- [ ] Navigation links work
- [ ] Dark mode toggles correctly
- [ ] Mobile menu works (hamburger opens sidebar)
- [ ] User menu dropdown works
- [ ] Fonts load correctly (Inter, IBM Plex Mono)
- [ ] Colors match design system (indigo, amber, slate)

## Next Milestone

Once foundation is complete, proceed to **Milestone 2: Catalog** to implement the first feature section.
