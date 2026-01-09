// =============================================================================
// Data Types
// =============================================================================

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

// =============================================================================
// Component Props
// =============================================================================

export interface InventoryProps {
  /** The list of batches to display */
  batches: Batch[]
  /** Pipeline stage definitions for kanban columns */
  pipelineStages: PipelineStage[]
  /** Amazon reconciliation records */
  amazonReconciliation: AmazonReconciliation[]
  /** Called when user wants to view a batch's details */
  onViewBatch?: (id: string) => void
  /** Called when user wants to edit a batch */
  onEditBatch?: (id: string) => void
  /** Called when user wants to delete a batch */
  onDeleteBatch?: (id: string) => void
  /** Called when user wants to create a new batch */
  onCreateBatch?: () => void
  /** Called when user moves a batch to a new stage */
  onMoveBatch?: (batchId: string, newStage: BatchStage) => void
  /** Called when user wants to split a batch */
  onSplitBatch?: (id: string) => void
  /** Called when user wants to merge batches */
  onMergeBatches?: (batchIds: string[]) => void
  /** Called when user uploads an attachment to a batch */
  onAddAttachment?: (batchId: string, file: File) => void
  /** Called when user removes an attachment from a batch */
  onRemoveAttachment?: (batchId: string, attachmentId: string) => void
  /** Called when user imports Amazon inventory data */
  onImportAmazonData?: () => void
  /** Called when user reconciles a batch with Amazon */
  onReconcileBatch?: (batchId: string) => void
}
