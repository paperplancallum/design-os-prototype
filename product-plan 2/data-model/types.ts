// =============================================================================
// InventoryOps - Complete Type Definitions
// =============================================================================

// -----------------------------------------------------------------------------
// Catalog Types
// -----------------------------------------------------------------------------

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

// -----------------------------------------------------------------------------
// Purchase Order Types
// -----------------------------------------------------------------------------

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

// -----------------------------------------------------------------------------
// Inventory/Batch Types
// -----------------------------------------------------------------------------

export type BatchStage = 'ordered' | 'factory' | 'inspected' | 'in-transit' | 'warehouse' | 'amazon'

export interface StageHistoryEntry {
  stage: BatchStage
  date: string
  note: string
}

export interface Attachment {
  id: string
  type: 'photo' | 'document'
  name: string
  uploadedAt: string
}

export interface Batch {
  id: string
  sku: string
  productName: string
  quantity: number
  stage: BatchStage
  supplierName: string
  poNumber: string
  shipmentId: string | null
  unitCost: number
  totalCost: number
  orderedDate: string
  expectedArrival: string
  actualArrival: string | null
  notes: string
  stageHistory: StageHistoryEntry[]
  attachments: Attachment[]
}

export type ReconciliationStatus = 'matched' | 'discrepancy'

export interface AmazonReconciliation {
  id: string
  batchId: string
  sku: string
  expectedQuantity: number
  amazonQuantity: number
  discrepancy: number
  status: ReconciliationStatus
  reconciledAt: string
  notes: string
}

export interface PipelineStage {
  id: BatchStage
  label: string
  order: number
}

// -----------------------------------------------------------------------------
// Cost & Payment Types
// -----------------------------------------------------------------------------

export type CostType = 'product' | 'shipping' | 'duties' | 'inspection' | 'storage'
export type PaymentStatus = 'unpaid' | 'partial' | 'paid' | 'overdue'
export type LinkedEntityType = 'purchase-order' | 'shipment' | 'batch'

export interface PaymentScheduleItem {
  id: string
  description: string
  percentage: number
  amount: number
  dueDate: string
  paidDate: string | null
  paidAmount: number
}

export interface Payment {
  id: string
  date: string
  amount: number
  method: string
  reference: string
  scheduleItemId: string | null
}

export interface Cost {
  id: string
  date: string
  description: string
  type: CostType
  linkedEntityType: LinkedEntityType
  linkedEntityId: string
  linkedEntityName: string
  amount: number
  paidAmount: number
  balance: number
  status: PaymentStatus
  paymentSchedule: PaymentScheduleItem[]
  payments: Payment[]
  notes: string
}

export interface CostTypeOption {
  id: CostType
  label: string
}

export interface FinancialSummary {
  totalCosts: number
  totalPaid: number
  outstanding: number
  upcomingThisWeek: number
  overdueCount: number
}

// -----------------------------------------------------------------------------
// Inspection Types
// -----------------------------------------------------------------------------

export type InspectionStatus = 'scheduled' | 'in-progress' | 'passed' | 'failed' | 'pending-rework' | 're-inspection'
export type DefectSeverity = 'minor' | 'major' | 'critical'
export type DefectType = 'cosmetic' | 'functional' | 'dimensional' | 'packaging' | 'labeling'

export interface Defect {
  id: string
  type: DefectType
  description: string
  quantity: number
  severity: DefectSeverity
  photoIds: string[]
}

export interface MeasurementCheck {
  id: string
  name: string
  specValue: string
  actualValue: string
  passed: boolean
}

export interface PackagingCheck {
  boxCondition: 'good' | 'damaged' | 'acceptable'
  labelingAccuracy: boolean
  barcodeScans: boolean
  notes: string
}

export interface InspectionPhoto {
  id: string
  url: string
  caption: string
  type: 'defect' | 'product' | 'packaging'
}

export interface ReworkRequest {
  id: string
  createdDate: string
  instructions: string
  supplierResponse: string | null
  completedDate: string | null
  status: 'pending' | 'in-progress' | 'completed'
}

export interface Inspection {
  id: string
  batchId: string
  batchName: string
  productName: string
  productSku: string
  scheduledDate: string
  completedDate: string | null
  inspector: string
  status: InspectionStatus
  sampleSize: number
  defectsFound: number
  defectRate: number
  result: 'pass' | 'fail' | 'pending'
  defects: Defect[]
  measurements: MeasurementCheck[]
  packaging: PackagingCheck | null
  photos: InspectionPhoto[]
  reworkRequest: ReworkRequest | null
  notes: string
}

export interface InspectionStatusOption {
  id: InspectionStatus
  label: string
}

export interface InspectionSummary {
  total: number
  scheduled: number
  passed: number
  failed: number
  pendingRework: number
  avgDefectRate: number
}
