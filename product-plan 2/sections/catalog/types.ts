// =============================================================================
// Data Types
// =============================================================================

export interface Product {
  id: string
  sku: string
  name: string
  unitCost: number
  supplierId: string
  stockLevel: number
  asin: string
  fnsku: string
  status: 'active' | 'inactive' | 'archived'
}

export interface Supplier {
  id: string
  name: string
  contactName: string
  contactEmail: string
  country: string
  productCount: number
  leadTimeDays: number
  paymentTerms: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface CatalogProps {
  /** List of products to display */
  products: Product[]
  /** List of suppliers to display */
  suppliers: Supplier[]

  // Product actions
  /** Called when user wants to add a new product */
  onCreateProduct?: () => void
  /** Called when user wants to edit a product */
  onEditProduct?: (id: string) => void
  /** Called when user wants to archive a product */
  onArchiveProduct?: (id: string) => void
  /** Called when user wants to delete a product */
  onDeleteProduct?: (id: string) => void
  /** Called when user initiates a bulk import */
  onImportProducts?: () => void
  /** Called when user wants to export products to CSV */
  onExportProducts?: () => void

  // Supplier actions
  /** Called when user wants to add a new supplier */
  onCreateSupplier?: () => void
  /** Called when user wants to edit a supplier */
  onEditSupplier?: (id: string) => void
  /** Called when user wants to delete a supplier */
  onDeleteSupplier?: (id: string) => void
}
