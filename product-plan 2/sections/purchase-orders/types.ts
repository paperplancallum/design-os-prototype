// =============================================================================
// Data Types
// =============================================================================

export type POStatus = 'draft' | 'sent' | 'confirmed' | 'partially-received' | 'received' | 'cancelled'

export interface LineItem {
  id: string
  sku: string
  productName: string
  quantity: number
  unitCost: number
  subtotal: number
}

export interface StatusHistoryEntry {
  status: POStatus
  date: string
  note: string
}

export interface PurchaseOrder {
  id: string
  poNumber: string
  supplierId: string
  supplierName: string
  status: POStatus
  orderDate: string
  expectedDate: string
  receivedDate: string | null
  paymentTerms: string
  notes: string
  subtotal: number
  total: number
  lineItems: LineItem[]
  statusHistory: StatusHistoryEntry[]
}

export interface POStatusOption {
  id: POStatus
  label: string
  order: number
}

export interface Supplier {
  id: string
  name: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface PurchaseOrdersProps {
  /** The list of purchase orders to display */
  purchaseOrders: PurchaseOrder[]
  /** Available PO status options */
  poStatuses: POStatusOption[]
  /** Available suppliers for filtering */
  suppliers: Supplier[]
  /** Called when user wants to view a PO's details */
  onViewPO?: (id: string) => void
  /** Called when user wants to edit a PO */
  onEditPO?: (id: string) => void
  /** Called when user wants to delete a PO */
  onDeletePO?: (id: string) => void
  /** Called when user wants to create a new PO */
  onCreatePO?: () => void
  /** Called when user wants to duplicate a PO */
  onDuplicatePO?: (id: string) => void
  /** Called when user wants to export a PO as PDF */
  onExportPDF?: (id: string) => void
  /** Called when user wants to send a PO to the supplier */
  onSendToSupplier?: (id: string) => void
  /** Called when user updates a PO's status */
  onUpdateStatus?: (id: string, newStatus: POStatus) => void
}
