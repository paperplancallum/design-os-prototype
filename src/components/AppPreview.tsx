import { useState, lazy, Suspense } from 'react'
import { AppShell } from '@/shell/components/AppShell'
import {
  LayoutDashboard,
  Package,
  Building2,
  ClipboardList,
  Boxes,
  ArrowLeftRight,
  DollarSign,
  ClipboardCheck,
  MapPin,
  History,
  Settings,
  HelpCircle,
  Inbox,
} from 'lucide-react'

// Lazy load section components
const CatalogView = lazy(() => import('@/sections/catalog/CatalogView'))
const SuppliersView = lazy(() => import('@/sections/suppliers/SuppliersView'))
const PurchaseOrdersView = lazy(() => import('@/sections/purchase-orders/PurchaseOrdersView'))
const InventoryView = lazy(() => import('@/sections/inventory/InventoryView'))
const TransfersView = lazy(() => import('@/sections/transfers/TransfersView'))
const CostsPaymentsView = lazy(() => import('@/sections/costs-and-payments/CostsPaymentsView'))
const InspectionsView = lazy(() => import('@/sections/inspections/InspectionsView'))
const LocationsView = lazy(() => import('@/sections/locations/LocationsView'))
const ActivityLogView = lazy(() => import('@/sections/activity-log/ActivityLogView'))
const InboxView = lazy(() => import('@/sections/inbox/InboxPreview'))

type Section =
  | 'dashboard'
  | 'catalog'
  | 'suppliers'
  | 'purchase-orders'
  | 'inbox'
  | 'inventory'
  | 'transfers'
  | 'costs-payments'
  | 'inspections'
  | 'locations'
  | 'activity-log'
  | 'settings'
  | 'help'

const navigationItems = [
  { label: 'Dashboard', href: 'dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: 'Catalog', href: 'catalog', icon: <Package className="w-5 h-5" /> },
  { label: 'Suppliers', href: 'suppliers', icon: <Building2 className="w-5 h-5" /> },
  { label: 'Purchase Orders', href: 'purchase-orders', icon: <ClipboardList className="w-5 h-5" /> },
  { label: 'Inbox', href: 'inbox', icon: <Inbox className="w-5 h-5" /> },
  { label: 'Inventory', href: 'inventory', icon: <Boxes className="w-5 h-5" /> },
  { label: 'Transfers', href: 'transfers', icon: <ArrowLeftRight className="w-5 h-5" /> },
  { label: 'Costs & Payments', href: 'costs-payments', icon: <DollarSign className="w-5 h-5" /> },
  { label: 'Inspections', href: 'inspections', icon: <ClipboardCheck className="w-5 h-5" /> },
  { label: 'Locations', href: 'locations', icon: <MapPin className="w-5 h-5" /> },
  { label: 'Activity Log', href: 'activity-log', icon: <History className="w-5 h-5" /> },
]

const utilityItems = [
  { label: 'Settings', href: 'settings', icon: <Settings className="w-5 h-5" /> },
  { label: 'Help', href: 'help', icon: <HelpCircle className="w-5 h-5" /> },
]

// Simple Dashboard placeholder
function DashboardView() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Welcome to InventoryOps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Active SKUs</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">24</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Open POs</p>
            <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">8</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">In Transit</p>
            <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">3</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Total Value</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">$142K</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="flex flex-col items-center gap-2 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <ClipboardList className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              <span className="text-sm text-slate-700 dark:text-slate-300">New PO</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <ArrowLeftRight className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-slate-700 dark:text-slate-300">New Transfer</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <ClipboardCheck className="w-6 h-6 text-green-600 dark:text-green-400" />
              <span className="text-sm text-slate-700 dark:text-slate-300">Log Inspection</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <DollarSign className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              <span className="text-sm text-slate-700 dark:text-slate-300">Record Cost</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Placeholder for sections without screen designs
function PlaceholderView({ title }: { title: string }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{title}</h1>
        <p className="text-slate-500 dark:text-slate-400">This section is coming soon</p>
      </div>
    </div>
  )
}

// Loading component
function LoadingView() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
      <div className="animate-pulse text-slate-400 dark:text-slate-500">Loading...</div>
    </div>
  )
}

// Error boundary fallback
function ErrorView({ section }: { section: string }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Section Not Available</h1>
        <p className="text-slate-500 dark:text-slate-400">
          The {section} section doesn't have a screen design yet
        </p>
      </div>
    </div>
  )
}

export function AppPreview() {
  const [activeSection, setActiveSection] = useState<Section>('dashboard')

  const navItemsWithActive = navigationItems.map(item => ({
    ...item,
    isActive: item.href === activeSection,
  }))

  const utilityItemsWithActive = utilityItems.map(item => ({
    ...item,
    isActive: item.href === activeSection,
  }))

  const handleNavigate = (href: string) => {
    setActiveSection(href as Section)
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardView />
      case 'catalog':
        return (
          <Suspense fallback={<LoadingView />}>
            <CatalogView />
          </Suspense>
        )
      case 'suppliers':
        return (
          <Suspense fallback={<LoadingView />}>
            <SuppliersView />
          </Suspense>
        )
      case 'purchase-orders':
        return (
          <Suspense fallback={<LoadingView />}>
            <PurchaseOrdersView />
          </Suspense>
        )
      case 'inbox':
        return (
          <Suspense fallback={<LoadingView />}>
            <InboxView />
          </Suspense>
        )
      case 'inventory':
        return (
          <Suspense fallback={<LoadingView />}>
            <InventoryView />
          </Suspense>
        )
      case 'transfers':
        return (
          <Suspense fallback={<LoadingView />}>
            <TransfersView />
          </Suspense>
        )
      case 'costs-payments':
        return (
          <Suspense fallback={<LoadingView />}>
            <CostsPaymentsView />
          </Suspense>
        )
      case 'inspections':
        return (
          <Suspense fallback={<LoadingView />}>
            <InspectionsView />
          </Suspense>
        )
      case 'locations':
        return (
          <Suspense fallback={<LoadingView />}>
            <LocationsView />
          </Suspense>
        )
      case 'activity-log':
        return (
          <Suspense fallback={<LoadingView />}>
            <ActivityLogView />
          </Suspense>
        )
      case 'settings':
        return <PlaceholderView title="Settings" />
      case 'help':
        return <PlaceholderView title="Help & Support" />
      default:
        return <ErrorView section={activeSection} />
    }
  }

  return (
    <AppShell
      navigationItems={navItemsWithActive}
      utilityItems={utilityItemsWithActive}
      user={{
        name: 'Demo User',
        email: 'demo@inventoryops.com',
      }}
      onNavigate={handleNavigate}
      onLogout={() => console.log('Logout clicked')}
    >
      {renderSection()}
    </AppShell>
  )
}

export default AppPreview
