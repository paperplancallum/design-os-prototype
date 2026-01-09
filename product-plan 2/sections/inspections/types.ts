// =============================================================================
// Data Types
// =============================================================================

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

// =============================================================================
// Component Props
// =============================================================================

export interface InspectionsProps {
  /** List of all inspections */
  inspections: Inspection[]
  /** Available status options */
  statusOptions: InspectionStatusOption[]
  /** Summary statistics */
  summary: InspectionSummary
  /** Called when user wants to view inspection details */
  onViewInspection?: (id: string) => void
  /** Called when user wants to edit an inspection */
  onEditInspection?: (id: string) => void
  /** Called when user wants to delete an inspection */
  onDeleteInspection?: (id: string) => void
  /** Called when user wants to schedule a new inspection */
  onScheduleInspection?: () => void
  /** Called when user wants to start recording results */
  onStartInspection?: (id: string) => void
  /** Called when user wants to create a rework request */
  onCreateRework?: (id: string) => void
  /** Called when user wants to schedule re-inspection */
  onScheduleReinspection?: (id: string) => void
  /** Called when user wants to view the linked batch */
  onViewBatch?: (batchId: string) => void
  /** Called when user wants to generate a report */
  onGenerateReport?: (id: string) => void
}
