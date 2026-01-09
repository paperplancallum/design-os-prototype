import { useState, lazy, Suspense } from 'react'
import { AppShell } from '@/shell/components/AppShell'
import { DashboardPreview } from '@/sections/dashboard/DashboardPreview'
import dashboardData from '../../product/sections/dashboard/data.json'
import type { DashboardData } from '../../product/sections/dashboard/types'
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
  FileText,
  Lightbulb,
} from 'lucide-react'

// Lazy load section components
const CatalogView = lazy(() => import('@/sections/catalog/CatalogView'))
const SuppliersView = lazy(() => import('@/sections/suppliers/SuppliersView'))
const PurchaseOrdersView = lazy(() => import('@/sections/purchase-orders/PurchaseOrdersView'))
const InventoryView = lazy(() => import('@/sections/inventory/InventoryView'))
const TransfersView = lazy(() => import('@/sections/transfers/TransfersView'))
const InvoicesPaymentsView = lazy(() => import('@/sections/invoices-and-payments/InvoicesPaymentsView'))
const InspectionsView = lazy(() => import('@/sections/inspections/InspectionsView'))
const LocationsView = lazy(() => import('@/sections/locations/LocationsView'))
const ActivityLogView = lazy(() => import('@/sections/activity-log/ActivityLogView'))
const InboxView = lazy(() => import('@/sections/inbox/InboxPreview'))
const DocumentsView = lazy(() => import('@/sections/documents/DocumentsPreview'))
const InventoryIntelligenceView = lazy(() => import('@/sections/inventory-intelligence/InventoryIntelligencePreview'))
const SettingsView = lazy(() => import('@/sections/settings/SettingsPreview'))

type Section =
  | 'dashboard'
  | 'catalog'
  | 'suppliers'
  | 'purchase-orders'
  | 'inbox'
  | 'inventory'
  | 'inventory-intelligence'
  | 'transfers'
  | 'invoices-payments'
  | 'inspections'
  | 'locations'
  | 'documents'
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
  { label: 'Inventory Intelligence', href: 'inventory-intelligence', icon: <Lightbulb className="w-5 h-5" /> },
  { label: 'Transfers', href: 'transfers', icon: <ArrowLeftRight className="w-5 h-5" /> },
  { label: 'Invoices & Payments', href: 'invoices-payments', icon: <DollarSign className="w-5 h-5" /> },
  { label: 'Inspections', href: 'inspections', icon: <ClipboardCheck className="w-5 h-5" /> },
  { label: 'Locations', href: 'locations', icon: <MapPin className="w-5 h-5" /> },
  { label: 'Documents', href: 'documents', icon: <FileText className="w-5 h-5" /> },
  { label: 'Activity Log', href: 'activity-log', icon: <History className="w-5 h-5" /> },
]

const utilityItems = [
  { label: 'Settings', href: 'settings', icon: <Settings className="w-5 h-5" /> },
  { label: 'Help', href: 'help', icon: <HelpCircle className="w-5 h-5" /> },
]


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
  const [selectedPOId, setSelectedPOId] = useState<string | null>(null)
  const [selectedTransferId, setSelectedTransferId] = useState<string | null>(null)

  // Navigation handlers for cross-section linking (e.g., from Inbox to PO/Transfer)
  const handleNavigateToPO = (poId: string) => {
    setSelectedPOId(poId)
    setActiveSection('purchase-orders')
  }

  const handleNavigateToTransfer = (transferId: string) => {
    setSelectedTransferId(transferId)
    setActiveSection('transfers')
  }

  const handleNavigateToInspection = () => {
    setActiveSection('inspections')
  }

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
    // Clear selections when manually navigating
    if (href !== 'purchase-orders') setSelectedPOId(null)
    if (href !== 'transfers') setSelectedTransferId(null)
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <DashboardPreview
            data={dashboardData as DashboardData}
            onNavigate={(section) => handleNavigate(section)}
          />
        )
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
            <PurchaseOrdersView
              initialSelectedId={selectedPOId}
              onClearSelection={() => setSelectedPOId(null)}
            />
          </Suspense>
        )
      case 'inbox':
        return (
          <Suspense fallback={<LoadingView />}>
            <InboxView
              onNavigateToPO={handleNavigateToPO}
              onNavigateToTransfer={handleNavigateToTransfer}
            />
          </Suspense>
        )
      case 'inventory':
        return (
          <Suspense fallback={<LoadingView />}>
            <InventoryView />
          </Suspense>
        )
      case 'inventory-intelligence':
        return (
          <Suspense fallback={<LoadingView />}>
            <InventoryIntelligenceView
              onNavigateToTransfer={handleNavigateToTransfer}
              onNavigateToPO={handleNavigateToPO}
            />
          </Suspense>
        )
      case 'transfers':
        return (
          <Suspense fallback={<LoadingView />}>
            <TransfersView
              initialSelectedId={selectedTransferId}
              onClearSelection={() => setSelectedTransferId(null)}
            />
          </Suspense>
        )
      case 'invoices-payments':
        return (
          <Suspense fallback={<LoadingView />}>
            <InvoicesPaymentsView />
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
      case 'documents':
        return (
          <Suspense fallback={<LoadingView />}>
            <DocumentsView
              onNavigateToPO={handleNavigateToPO}
              onNavigateToTransfer={handleNavigateToTransfer}
              onNavigateToInspection={handleNavigateToInspection}
            />
          </Suspense>
        )
      case 'settings':
        return (
          <Suspense fallback={<LoadingView />}>
            <SettingsView />
          </Suspense>
        )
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
