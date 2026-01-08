// =============================================================================
// View Types
// =============================================================================

export type InventoryIntelligenceTab =
  | 'dashboard'
  | 'transfer-suggestions'
  | 'po-suggestions'
  | 'forecasts'

// =============================================================================
// Shipping Route Types
// =============================================================================

export type ShippingMethod = 'sea' | 'air' | 'ground' | 'express' | 'rail'

export interface TransitDays {
  min: number
  typical: number
  max: number
}

export interface RouteCosts {
  perUnit: number | null
  perKg: number | null
  flatFee: number | null
  currency: string
}

export interface ShippingRoute {
  id: string
  name: string
  fromLocationId: string
  fromLocationName: string
  toLocationId: string
  toLocationName: string
  method: ShippingMethod
  transitDays: TransitDays
  costs: RouteCosts
  isDefault: boolean
  isActive: boolean
  notes: string
  createdAt: string
  updatedAt: string
}

// =============================================================================
// Sales Forecast Types
// =============================================================================

export type ForecastSource = 'manual' | 'amazon-api' | 'calculated' | 'imported'

export type ConfidenceLevel = 'high' | 'medium' | 'low'

export interface SeasonalMultiplier {
  month: number // 1-12
  multiplier: number // e.g., 1.5 for 50% increase
}

export interface SalesForecast {
  id: string
  productId: string
  sku: string
  productName: string
  locationId: string
  locationName: string
  dailyRate: number
  weeklyRate: number
  monthlyRate: number
  source: ForecastSource
  confidence: ConfidenceLevel
  seasonalMultipliers: SeasonalMultiplier[]
  effectiveDate: string
  notes: string
  lastUpdatedAt: string
  lastUpdatedBy: string
}

// =============================================================================
// Safety Stock Rule Types
// =============================================================================

export type ThresholdType = 'units' | 'days-of-cover'

export interface SafetyStockRule {
  id: string
  productId: string
  sku: string
  productName: string
  locationId: string
  locationName: string
  thresholdType: ThresholdType
  thresholdValue: number
  seasonalMultipliers: SeasonalMultiplier[]
  isActive: boolean
  createdAt: string
  updatedAt: string
}

// =============================================================================
// Replenishment Suggestion Types
// =============================================================================

export type SuggestionType = 'transfer' | 'purchase-order'

export type SuggestionUrgency = 'critical' | 'warning' | 'planned' | 'monitor'

export type SuggestionStatus = 'pending' | 'accepted' | 'dismissed' | 'snoozed'

export type ReasoningItemType = 'info' | 'warning' | 'calculation'

export interface ReasoningItem {
  type: ReasoningItemType
  message: string
  value?: string | number
}

export interface ReplenishmentSuggestion {
  id: string
  type: SuggestionType
  urgency: SuggestionUrgency
  status: SuggestionStatus

  // Product information
  productId: string
  sku: string
  productName: string

  // Destination (usually Amazon location)
  destinationLocationId: string
  destinationLocationName: string

  // Current state at destination
  currentStock: number
  inTransitQuantity: number
  reservedQuantity: number
  availableStock: number

  // Sales and coverage
  dailySalesRate: number
  weeklySalesRate: number
  daysOfStockRemaining: number
  stockoutDate: string | null
  safetyStockThreshold: number

  // Recommendation
  recommendedQty: number
  estimatedArrival: string | null

  // Source (for transfers)
  sourceLocationId: string | null
  sourceLocationName: string | null
  sourceAvailableQty: number | null

  // Supplier (for POs)
  supplierId: string | null
  supplierName: string | null
  supplierLeadTimeDays: number | null

  // Route information
  routeId: string | null
  routeName: string | null
  routeMethod: ShippingMethod | null
  routeTransitDays: number | null

  // Reasoning
  reasoning: ReasoningItem[]

  // Metadata
  generatedAt: string
  snoozedUntil: string | null
  dismissedReason: string | null
  acceptedAt: string | null
  linkedEntityId: string | null
  linkedEntityType: 'transfer' | 'purchase-order' | null
}

// =============================================================================
// Dashboard Summary Types
// =============================================================================

export interface UrgencyCounts {
  critical: number
  warning: number
  planned: number
  monitor: number
}

export interface LocationHealth {
  locationId: string
  locationName: string
  locationType: string
  totalProducts: number
  healthyCount: number
  warningCount: number
  criticalCount: number
  totalValue: number
}

export interface DashboardSummary {
  totalActiveProducts: number
  totalSuggestions: number
  urgencyCounts: UrgencyCounts
  locationHealth: LocationHealth[]
  recentlyDismissed: number
  recentlySnoozed: number
  lastCalculatedAt: string
}

// =============================================================================
// Settings Types
// =============================================================================

export interface UrgencyThresholds {
  criticalDays: number
  warningDays: number
  plannedDays: number
}

export interface IntelligenceSettings {
  urgencyThresholds: UrgencyThresholds
  autoRefreshIntervalMinutes: number
  defaultSafetyStockDays: number
  includeInTransitInCalculations: boolean
  notifyOnCritical: boolean
  notifyOnWarning: boolean
}

// =============================================================================
// Option Types for UI
// =============================================================================

export interface ShippingMethodOption {
  id: ShippingMethod
  label: string
  icon?: string
}

export interface UrgencyOption {
  id: SuggestionUrgency
  label: string
  color: string
}

export interface ThresholdTypeOption {
  id: ThresholdType
  label: string
}

export interface ForecastSourceOption {
  id: ForecastSource
  label: string
}

// =============================================================================
// Reference Types (from other sections)
// =============================================================================

export interface LocationReference {
  id: string
  name: string
  type: string
}

export interface ProductReference {
  id: string
  sku: string
  name: string
  supplierId: string
}

export interface SupplierReference {
  id: string
  name: string
  leadTimeDays: number
}

// =============================================================================
// Prefill Data Types (for Accept actions)
// =============================================================================

export interface TransferPrefillData {
  sourceLocationId: string
  destinationLocationId: string
  lineItems: {
    productId: string
    sku: string
    quantity: number
  }[]
  routeId?: string
  suggestionId: string
}

export interface POPrefillData {
  supplierId: string
  lineItems: {
    productId: string
    sku: string
    quantity: number
  }[]
  suggestionId: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface InventoryIntelligenceProps {
  // Dashboard data
  dashboardSummary: DashboardSummary

  // Suggestions
  transferSuggestions: ReplenishmentSuggestion[]
  poSuggestions: ReplenishmentSuggestion[]

  // Configuration data
  routes: ShippingRoute[]
  forecasts: SalesForecast[]
  safetyStockRules: SafetyStockRule[]
  settings: IntelligenceSettings

  // Reference data
  locations: LocationReference[]
  products: ProductReference[]
  suppliers: SupplierReference[]

  // Options for dropdowns
  shippingMethods: ShippingMethodOption[]
  urgencyOptions: UrgencyOption[]
  thresholdTypes: ThresholdTypeOption[]
  forecastSources: ForecastSourceOption[]

  // Suggestion callbacks
  onAcceptTransferSuggestion?: (id: string) => void
  onAcceptPOSuggestion?: (id: string) => void
  onDismissSuggestion?: (id: string, reason?: string) => void
  onSnoozeSuggestion?: (id: string, until: string) => void
  onViewSuggestionDetail?: (id: string) => void
  onRefreshSuggestions?: () => void

  // Route callbacks
  onCreateRoute?: () => void
  onEditRoute?: (id: string) => void
  onDeleteRoute?: (id: string) => void
  onSetDefaultRoute?: (id: string) => void
  onToggleRouteActive?: (id: string) => void

  // Forecast callbacks
  onUpdateForecast?: (id: string, data: Partial<SalesForecast>) => void
  onCreateForecast?: () => void
  onDeleteForecast?: (id: string) => void

  // Safety stock callbacks
  onUpdateSafetyRule?: (id: string, data: Partial<SafetyStockRule>) => void
  onCreateSafetyRule?: () => void
  onDeleteSafetyRule?: (id: string) => void

  // Settings callbacks
  onUpdateSettings?: (settings: Partial<IntelligenceSettings>) => void

  // Navigation callbacks
  onNavigateToTransferForm?: (prefillData: TransferPrefillData) => void
  onNavigateToPOForm?: (prefillData: POPrefillData) => void
}

// =============================================================================
// Dashboard Component Props
// =============================================================================

export interface DashboardViewProps {
  summary: DashboardSummary
  topSuggestions: ReplenishmentSuggestion[]
  onViewAllSuggestions?: (type: SuggestionType) => void
  onAcceptSuggestion?: (id: string, type: SuggestionType) => void
  onRefresh?: () => void
}

// =============================================================================
// Suggestions Component Props
// =============================================================================

export interface SuggestionsViewProps {
  suggestions: ReplenishmentSuggestion[]
  type: SuggestionType
  locations: LocationReference[]
  urgencyOptions: UrgencyOption[]
  onAccept?: (id: string) => void
  onDismiss?: (id: string, reason?: string) => void
  onSnooze?: (id: string, until: string) => void
  onViewDetail?: (id: string) => void
}

export interface SuggestionRowProps {
  suggestion: ReplenishmentSuggestion
  onAccept?: () => void
  onDismiss?: () => void
  onSnooze?: () => void
  onViewDetail?: () => void
  isExpanded?: boolean
  onToggleExpand?: () => void
}

export interface SuggestionDetailProps {
  suggestion: ReplenishmentSuggestion
  route?: ShippingRoute
  onAccept?: (adjustedQty?: number) => void
  onDismiss?: (reason?: string) => void
  onSnooze?: (until: string) => void
  onClose?: () => void
}

export interface ReasoningListProps {
  items: ReasoningItem[]
}

// =============================================================================
// Routes Component Props
// =============================================================================

export interface RoutesViewProps {
  routes: ShippingRoute[]
  locations: LocationReference[]
  shippingMethods: ShippingMethodOption[]
  onCreateRoute?: () => void
  onEditRoute?: (id: string) => void
  onDeleteRoute?: (id: string) => void
  onSetDefault?: (id: string) => void
  onToggleActive?: (id: string) => void
}

export interface RouteRowProps {
  route: ShippingRoute
  onEdit?: () => void
  onDelete?: () => void
  onSetDefault?: () => void
  onToggleActive?: () => void
}

export interface RouteFormProps {
  route?: ShippingRoute
  locations: LocationReference[]
  shippingMethods: ShippingMethodOption[]
  existingRoutes: ShippingRoute[]
  onSubmit?: (data: RouteFormData) => void
  onCancel?: () => void
}

export interface RouteFormData {
  name: string
  fromLocationId: string
  toLocationId: string
  method: ShippingMethod
  transitDays: TransitDays
  costs: RouteCosts
  isDefault: boolean
  notes: string
}

// =============================================================================
// Forecasts Component Props
// =============================================================================

export interface ForecastsViewProps {
  forecasts: SalesForecast[]
  products: ProductReference[]
  locations: LocationReference[]
  forecastSources: ForecastSourceOption[]
  onUpdate?: (id: string, data: Partial<SalesForecast>) => void
  onCreate?: () => void
  onDelete?: (id: string) => void
}

export interface ForecastRowProps {
  forecast: SalesForecast
  onUpdate?: (data: Partial<SalesForecast>) => void
  onDelete?: () => void
}

export interface ForecastFormProps {
  forecast?: SalesForecast
  products: ProductReference[]
  locations: LocationReference[]
  forecastSources: ForecastSourceOption[]
  onSubmit?: (data: ForecastFormData) => void
  onCancel?: () => void
}

export interface ForecastFormData {
  productId: string
  locationId: string
  dailyRate: number
  source: ForecastSource
  confidence: ConfidenceLevel
  seasonalMultipliers: SeasonalMultiplier[]
  notes: string
}

// =============================================================================
// Safety Stock Component Props
// =============================================================================

export interface SafetyStockViewProps {
  rules: SafetyStockRule[]
  products: ProductReference[]
  locations: LocationReference[]
  thresholdTypes: ThresholdTypeOption[]
  onUpdate?: (id: string, data: Partial<SafetyStockRule>) => void
  onCreate?: () => void
  onDelete?: (id: string) => void
}

export interface SafetyStockRowProps {
  rule: SafetyStockRule
  currentStock?: number
  dailyRate?: number
  onUpdate?: (data: Partial<SafetyStockRule>) => void
  onDelete?: () => void
}

export interface SafetyStockFormProps {
  rule?: SafetyStockRule
  products: ProductReference[]
  locations: LocationReference[]
  thresholdTypes: ThresholdTypeOption[]
  onSubmit?: (data: SafetyStockFormData) => void
  onCancel?: () => void
}

export interface SafetyStockFormData {
  productId: string
  locationId: string
  thresholdType: ThresholdType
  thresholdValue: number
  seasonalMultipliers: SeasonalMultiplier[]
}

// =============================================================================
// Shared Component Props
// =============================================================================

export interface UrgencyBadgeProps {
  urgency: SuggestionUrgency
  size?: 'sm' | 'md' | 'lg'
}

export interface StockIndicatorProps {
  current: number
  threshold: number
  max?: number
  showLabel?: boolean
}

export interface DaysRemainingBadgeProps {
  days: number
  stockoutDate?: string | null
  urgency?: SuggestionUrgency
}

export interface SeasonalMultiplierEditorProps {
  multipliers: SeasonalMultiplier[]
  onChange?: (multipliers: SeasonalMultiplier[]) => void
}

// =============================================================================
// Sales History Types (for Forecasting Workbench)
// =============================================================================

export type SalesHistorySource = 'amazon-api' | 'manual' | 'imported'

export interface SalesHistoryEntry {
  id: string
  productId: string
  sku: string
  productName: string
  locationId: string
  locationName: string
  date: string // YYYY-MM-DD
  unitsSold: number
  revenue: number
  currency: string
  source: SalesHistorySource
  createdAt: string
}

// =============================================================================
// Blackout Day Types (for Forecasting Workbench)
// =============================================================================

export type BlackoutReason =
  | 'stockout'
  | 'low-inventory'
  | 'promotion'
  | 'external-event'
  | 'data-error'
  | 'auto-detected-dip'
  | 'auto-detected-spike'
  | 'manual'

export type BlackoutAction = 'exclude' | 'flag-for-review' | 'include-as-is'

export type DetectionMethod = 'auto-zscore' | 'auto-iqr' | 'auto-percent' | 'manual'

export interface BlackoutDay {
  id: string
  productId: string
  sku: string
  productName: string
  locationId: string
  locationName: string
  date: string
  reason: BlackoutReason
  action: BlackoutAction
  detectionMethod: DetectionMethod
  zScore?: number
  percentDeviation?: number
  originalValue: number
  notes: string
  createdAt: string
  createdBy: 'system' | string
  overriddenAt?: string
  overriddenBy?: string
}

// =============================================================================
// Forecast Model Types (for Forecasting Workbench)
// =============================================================================

export type ForecastModelType =
  | 'simple-moving-average'
  | 'exponential-smoothing'
  | 'seasonal-naive'
  | 'holt-winters'

export type TrendType = 'additive' | 'multiplicative'
export type SeasonalTypeConfig = 'additive' | 'multiplicative'
export type SeasonalPeriod = 'weekly' | 'yearly'

export interface ForecastModelParameters {
  // Simple Moving Average
  windowDays?: 7 | 14 | 30 | 90

  // Exponential Smoothing & Holt-Winters
  alpha?: number // Level smoothing (0-1)
  beta?: number // Trend smoothing (0-1), Holt-Winters only
  gamma?: number // Seasonal smoothing (0-1), Holt-Winters only

  // Seasonal Naive
  seasonType?: SeasonalPeriod

  // Holt-Winters
  seasonLength?: number // e.g., 7 for weekly, 365 for yearly
  trendType?: TrendType
  seasonalTypeConfig?: SeasonalTypeConfig
}

export interface ForecastModelConfig {
  id: string
  name: string
  description: string
  type: ForecastModelType
  parameters: ForecastModelParameters
  isDefault: boolean
  createdAt: string
}

// =============================================================================
// Forecast Result Types (for Forecasting Workbench)
// =============================================================================

export interface ForecastPoint {
  date: string
  value: number
  lowerBound: number
  upperBound: number
}

export type ForecastHorizon = 'short' | 'medium' | 'long'

export interface ForecastAccuracyMetrics {
  mape: number // Mean Absolute Percentage Error (0-100)
  bias: number // Positive = over-forecasting
  mae: number // Mean Absolute Error
  rmse: number // Root Mean Square Error
}

export type AccuracyRating = 'excellent' | 'good' | 'acceptable' | 'poor'

export interface ForecastResult {
  id: string
  productId: string
  sku: string
  productName: string
  locationId: string
  locationName: string
  modelConfigId: string
  modelType: ForecastModelType
  modelName: string
  horizon: ForecastHorizon
  horizonDays: number
  points: ForecastPoint[]
  dailyAverage: number
  weeklyTotal: number
  monthlyTotal: number
  accuracy?: ForecastAccuracyMetrics
  accuracyRating?: AccuracyRating
  isRecommended?: boolean
  generatedAt: string
  historyUsedFrom: string
  historyUsedTo: string
  blackoutDaysExcluded: number
}

// =============================================================================
// Forecast Adjustment Types (for Forecasting Workbench)
// =============================================================================

export type AdjustmentType =
  | 'absolute-daily' // Add/subtract X units per day
  | 'percentage' // Increase/decrease by X%
  | 'seasonal-override' // Override seasonal multiplier
  | 'cap' // Maximum daily forecast
  | 'floor' // Minimum daily forecast

export interface ForecastAdjustment {
  id: string
  forecastId: string
  productId: string
  sku: string
  productName: string
  locationId: string
  locationName: string
  type: AdjustmentType
  value: number
  startDate: string
  endDate: string
  affectedMonths?: number[] // For seasonal overrides (1-12)
  priority: number // Lower = applied first
  reason: string
  impactUnits?: number // Calculated impact in units
  impactPercent?: number // Calculated impact as percentage
  createdAt: string
  createdBy: string
  isActive: boolean
}

// =============================================================================
// Forecasting Workbench Sub-View Types
// =============================================================================

export type ForecastSubView = 'list' | 'builder' | 'adjustments'

// =============================================================================
// Anomaly Detection Settings
// =============================================================================

export interface AnomalyDetectionSettings {
  method: DetectionMethod
  zScoreThreshold: number // Default 2.5
  iqrMultiplier: number // Default 1.5
  percentThreshold: number // Default 50 (%)
  autoExcludeDips: boolean // Default true
  autoFlagSpikes: boolean // Default true (flag, not exclude)
}

// =============================================================================
// Forecasting Workbench Component Props
// =============================================================================

export interface ForecastingWorkbenchProps {
  productId: string
  sku: string
  productName: string
  locationId: string
  locationName: string

  // Data
  salesHistory: SalesHistoryEntry[]
  blackoutDays: BlackoutDay[]
  modelConfigs: ForecastModelConfig[]
  forecastResults: ForecastResult[]
  adjustments: ForecastAdjustment[]
  existingForecast?: SalesForecast

  // Settings
  detectionSettings: AnomalyDetectionSettings
  selectedHorizon: ForecastHorizon
  selectedModelIds: string[]

  // Callbacks
  onRunDetection?: (settings: AnomalyDetectionSettings) => void
  onUpdateBlackout?: (id: string, action: BlackoutAction) => void
  onCreateBlackout?: (date: string, reason: BlackoutReason) => void
  onDeleteBlackout?: (id: string) => void
  onSelectHorizon?: (horizon: ForecastHorizon) => void
  onToggleModel?: (modelId: string) => void
  onSelectModel?: (modelId: string) => void
  onSaveAdjustment?: (adjustment: Omit<ForecastAdjustment, 'id' | 'createdAt'>) => void
  onUpdateAdjustment?: (id: string, data: Partial<ForecastAdjustment>) => void
  onDeleteAdjustment?: (id: string) => void
  onApplyForecast?: (result: ForecastResult, adjustments: ForecastAdjustment[]) => void
  onExportData?: (format: 'csv' | 'json') => void
  onBack?: () => void
}

// =============================================================================
// Sales History Chart Props
// =============================================================================

export interface SalesHistoryChartProps {
  salesHistory: SalesHistoryEntry[]
  blackoutDays: BlackoutDay[]
  forecastResults?: ForecastResult[]
  selectedModelIds?: string[]
  startDate?: string
  endDate?: string
  showBlackoutMarkers?: boolean
  showConfidenceIntervals?: boolean
  onDateClick?: (date: string) => void
  onBlackoutToggle?: (id: string) => void
}

// =============================================================================
// Model Comparison Props
// =============================================================================

export interface ModelComparisonProps {
  results: ForecastResult[]
  selectedModelIds: string[]
  recommendedModelId?: string
  onToggleModel: (id: string) => void
  onSelectRecommended?: () => void
}

export interface ModelSelectorProps {
  configs: ForecastModelConfig[]
  results: ForecastResult[]
  selectedIds: string[]
  onToggle: (id: string) => void
  onSelect?: (id: string) => void
}

export interface AccuracyMetricsCardProps {
  metrics: ForecastAccuracyMetrics
  rating: AccuracyRating
  modelName: string
  isRecommended?: boolean
  onSelect?: () => void
}

// =============================================================================
// Blackout Management Props
// =============================================================================

export interface BlackoutCalendarProps {
  salesHistory: SalesHistoryEntry[]
  blackoutDays: BlackoutDay[]
  month: number // 1-12
  year: number
  onDateClick?: (date: string) => void
  onBlackoutToggle?: (id: string, action: BlackoutAction) => void
  onNavigateMonth?: (direction: 'prev' | 'next') => void
}

export interface BlackoutRowProps {
  blackout: BlackoutDay
  onToggle?: (action: BlackoutAction) => void
  onDelete?: () => void
}

export interface AnomalyDetectionPanelProps {
  settings: AnomalyDetectionSettings
  detectedCount: number
  excludedCount: number
  flaggedCount: number
  onUpdateSettings?: (settings: Partial<AnomalyDetectionSettings>) => void
  onRunDetection?: () => void
}

// =============================================================================
// Adjustment Editor Props
// =============================================================================

export interface AdjustmentEditorProps {
  adjustments: ForecastAdjustment[]
  baselineDaily: number
  adjustedDaily: number
  forecastPoints?: ForecastPoint[]
  adjustedPoints?: ForecastPoint[]
  onSave?: (adjustment: Omit<ForecastAdjustment, 'id' | 'createdAt'>) => void
  onUpdate?: (id: string, data: Partial<ForecastAdjustment>) => void
  onDelete?: (id: string) => void
  onReorder?: (id: string, newPriority: number) => void
}

export interface AdjustmentRowProps {
  adjustment: ForecastAdjustment
  onEdit?: () => void
  onDelete?: () => void
  onToggleActive?: () => void
}

export interface AdjustmentFormProps {
  adjustment?: ForecastAdjustment
  onSubmit?: (data: AdjustmentFormData) => void
  onCancel?: () => void
}

export interface AdjustmentFormData {
  type: AdjustmentType
  value: number
  startDate: string
  endDate: string
  affectedMonths?: number[]
  reason: string
  priority: number
}

export interface AdjustmentImpactPreviewProps {
  beforePoints: ForecastPoint[]
  afterPoints: ForecastPoint[]
  impactSummary: {
    periodLabel: string
    beforeTotal: number
    afterTotal: number
    changeUnits: number
    changePercent: number
  }[]
}

// =============================================================================
// Time Horizon Selector Props
// =============================================================================

export interface TimeHorizonSelectorProps {
  selected: ForecastHorizon
  onChange: (horizon: ForecastHorizon) => void
}

export interface HorizonOption {
  id: ForecastHorizon
  label: string
  days: number
}

// =============================================================================
// Enhanced Inventory Intelligence Props (with Forecasting Workbench)
// =============================================================================

export interface InventoryIntelligencePropsEnhanced extends InventoryIntelligenceProps {
  // Sales History & Forecasting Workbench data
  salesHistory?: SalesHistoryEntry[]
  blackoutDays?: BlackoutDay[]
  forecastModelConfigs?: ForecastModelConfig[]
  forecastResults?: ForecastResult[]
  forecastAdjustments?: ForecastAdjustment[]
  detectionSettings?: AnomalyDetectionSettings

  // Forecasting Workbench callbacks
  onRunAnomalyDetection?: (settings: AnomalyDetectionSettings) => void
  onUpdateBlackoutAction?: (id: string, action: BlackoutAction) => void
  onCreateBlackout?: (date: string, reason: BlackoutReason, productId: string, locationId: string) => void
  onDeleteBlackout?: (id: string) => void
  onSaveForecastAdjustment?: (adjustment: Omit<ForecastAdjustment, 'id' | 'createdAt'>) => void
  onUpdateForecastAdjustment?: (id: string, data: Partial<ForecastAdjustment>) => void
  onDeleteForecastAdjustment?: (id: string) => void
  onApplyForecastResult?: (result: ForecastResult, adjustments: ForecastAdjustment[]) => void
  onExportForecastData?: (productId: string, locationId: string, format: 'csv' | 'json') => void
}

// =============================================================================
// Transfer Timeline Component Props
// =============================================================================

export interface TransferTimelineProps {
  suggestion: ReplenishmentSuggestion
}
