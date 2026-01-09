import { useState } from 'react'
import { Package, Building2 } from 'lucide-react'
import type { CatalogProps } from '../types'
import { ProductsTable } from './ProductsTable'
import { SuppliersTable } from './SuppliersTable'

type TabId = 'products' | 'suppliers'

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'products', label: 'Products', icon: <Package className="w-4 h-4" /> },
  { id: 'suppliers', label: 'Suppliers', icon: <Building2 className="w-4 h-4" /> },
]

export function Catalog({
  products,
  suppliers,
  onCreateProduct,
  onEditProduct,
  onArchiveProduct,
  onDeleteProduct,
  onImportProducts,
  onExportProducts,
  onCreateSupplier,
  onEditSupplier,
  onDeleteSupplier,
}: CatalogProps) {
  const [activeTab, setActiveTab] = useState<TabId>('products')

  // Helper to get supplier name by ID
  const getSupplierName = (supplierId: string) => {
    const supplier = suppliers.find((s) => s.id === supplierId)
    return supplier?.name ?? 'Unknown'
  }

  return (
    <div className="min-h-full bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Catalog
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage your products and suppliers
          </p>
        </div>

        {/* Tabs */}
        <div className="px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg
                  border-b-2 -mb-px transition-colors
                  ${
                    activeTab === tab.id
                      ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400 bg-slate-50 dark:bg-slate-950'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }
                `}
              >
                {tab.icon}
                {tab.label}
                <span
                  className={`
                    ml-1 px-2 py-0.5 text-xs rounded-full
                    ${
                      activeTab === tab.id
                        ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }
                  `}
                >
                  {tab.id === 'products' ? products.length : suppliers.length}
                </span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'products' ? (
          <ProductsTable
            products={products}
            getSupplierName={getSupplierName}
            suppliers={suppliers}
            onCreate={onCreateProduct}
            onEdit={onEditProduct}
            onArchive={onArchiveProduct}
            onDelete={onDeleteProduct}
            onImport={onImportProducts}
            onExport={onExportProducts}
          />
        ) : (
          <SuppliersTable
            suppliers={suppliers}
            onCreate={onCreateSupplier}
            onEdit={onEditSupplier}
            onDelete={onDeleteSupplier}
          />
        )}
      </div>
    </div>
  )
}
