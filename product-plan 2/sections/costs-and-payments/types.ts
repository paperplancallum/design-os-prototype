// =============================================================================
// Data Types
// =============================================================================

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

// =============================================================================
// Component Props
// =============================================================================

export interface CostsPaymentsProps {
  /** List of all costs */
  costs: Cost[]
  /** Available cost type options */
  costTypes: CostTypeOption[]
  /** Financial summary data */
  summary: FinancialSummary
  /** Called when user wants to view cost details */
  onViewCost?: (id: string) => void
  /** Called when user wants to edit a cost */
  onEditCost?: (id: string) => void
  /** Called when user wants to delete a cost */
  onDeleteCost?: (id: string) => void
  /** Called when user wants to add a new cost */
  onAddCost?: () => void
  /** Called when user wants to record a payment */
  onRecordPayment?: (costId: string) => void
  /** Called when user wants to view linked entity */
  onViewLinkedEntity?: (type: LinkedEntityType, id: string) => void
  /** Called when user wants to view landed cost for a product */
  onViewLandedCost?: (productId: string) => void
}
