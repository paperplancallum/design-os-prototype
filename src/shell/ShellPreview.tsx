import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Boxes,
  Truck,
  DollarSign,
  ClipboardCheck,
  Settings,
  HelpCircle,
} from 'lucide-react'
import { AppShell } from './components/AppShell'

export default function ShellPreview() {
  const navigationItems = [
    {
      label: 'Dashboard',
      href: '/',
      icon: <LayoutDashboard className="w-5 h-5" />,
      isActive: true,
    },
    {
      label: 'Catalog',
      href: '/catalog',
      icon: <Package className="w-5 h-5" />,
    },
    {
      label: 'Purchase Orders',
      href: '/purchase-orders',
      icon: <ShoppingCart className="w-5 h-5" />,
    },
    {
      label: 'Inventory',
      href: '/inventory',
      icon: <Boxes className="w-5 h-5" />,
    },
    {
      label: 'Transfers',
      href: '/transfers',
      icon: <Truck className="w-5 h-5" />,
    },
    {
      label: 'Invoices & Payments',
      href: '/invoices',
      icon: <DollarSign className="w-5 h-5" />,
    },
    {
      label: 'Inspections',
      href: '/inspections',
      icon: <ClipboardCheck className="w-5 h-5" />,
    },
  ]

  const utilityItems = [
    {
      label: 'Settings',
      href: '/settings',
      icon: <Settings className="w-5 h-5" />,
    },
    {
      label: 'Help',
      href: '/help',
      icon: <HelpCircle className="w-5 h-5" />,
    },
  ]

  const user = {
    name: 'Alex Morgan',
    email: 'alex@example.com',
    avatarUrl: undefined,
  }

  return (
    <AppShell
      navigationItems={navigationItems}
      utilityItems={utilityItems}
      user={user}
      onNavigate={(href) => console.log('Navigate to:', href)}
      onLogout={() => console.log('Logout')}
    >
      <div className="p-6 lg:p-8">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          Overview of your inventory operations.
        </p>

        {/* Placeholder metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Active POs', value: '12' },
            { label: 'In Transit', value: '8 batches' },
            { label: 'Pending Inspections', value: '3' },
            { label: 'At Amazon', value: '24,500 units' },
          ].map((metric) => (
            <div
              key={metric.label}
              className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800"
            >
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {metric.label}
              </p>
              <p className="text-2xl font-semibold text-slate-900 dark:text-white mt-1">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* Placeholder content area */}
        <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="text-lg font-medium text-slate-900 dark:text-white mb-4">
            Recent Activity
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Section content will render here when you design your screens.
          </p>
        </div>
      </div>
    </AppShell>
  )
}
