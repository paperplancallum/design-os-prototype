/**
 * Anomaly Detection for Sales History
 *
 * Uses Z-score based detection with asymmetric treatment:
 * - Dips (z < -threshold): Auto-exclude (likely stockouts/issues)
 * - Spikes (z > threshold): Flag for review (could be legitimate)
 */

import type {
  SalesHistoryEntry,
  BlackoutDay,
  BlackoutReason,
  BlackoutAction,
  DetectionMethod,
  AnomalyDetectionSettings
} from '../../../../../product/sections/inventory-intelligence/types'

export interface DetectedAnomaly {
  date: string
  originalValue: number
  zScore: number
  percentDeviation: number
  reason: BlackoutReason
  action: BlackoutAction
  detectionMethod: DetectionMethod
}

export interface AnomalyDetectionResult {
  anomalies: DetectedAnomaly[]
  stats: {
    mean: number
    stdDev: number
    median: number
    totalDays: number
    excludedCount: number
    flaggedCount: number
  }
}

/**
 * Calculate mean of values
 */
function calculateMean(values: number[]): number {
  if (values.length === 0) return 0
  return values.reduce((a, b) => a + b, 0) / values.length
}

/**
 * Calculate standard deviation of values
 */
function calculateStdDev(values: number[], mean: number): number {
  if (values.length < 2) return 0
  const squaredDiffs = values.map(v => Math.pow(v - mean, 2))
  return Math.sqrt(squaredDiffs.reduce((a, b) => a + b, 0) / values.length)
}

/**
 * Calculate median of values
 */
function calculateMedian(values: number[]): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2
}

/**
 * Calculate Z-score for a value
 *
 * Z = (x - mean) / stdDev
 */
function calculateZScore(value: number, mean: number, stdDev: number): number {
  if (stdDev === 0) return 0
  return (value - mean) / stdDev
}

/**
 * Calculate percentage deviation from mean
 */
function calculatePercentDeviation(value: number, mean: number): number {
  if (mean === 0) return 0
  return Math.round(((value - mean) / mean) * 100 * 10) / 10
}

/**
 * Default anomaly detection settings
 */
export const defaultSettings: AnomalyDetectionSettings = {
  method: 'z-score',
  zScoreThreshold: 2.5,
  dipThreshold: -2.5,
  spikeThreshold: 2.5,
  minHistoryDays: 14,
  autoExcludeDips: true,
  autoExcludeStockouts: true,
  flagSpikesForReview: true
}

/**
 * Detect anomalies in sales history using Z-score method
 *
 * Algorithm:
 * 1. Calculate mean and standard deviation of sales
 * 2. For each day, calculate Z-score
 * 3. If Z < dipThreshold: mark as dip (auto-exclude)
 * 4. If Z > spikeThreshold: mark as spike (flag for review)
 * 5. If units very low (< 10% of mean): check for stockout
 */
export function detectAnomalies(
  salesHistory: SalesHistoryEntry[],
  settings: AnomalyDetectionSettings = defaultSettings
): AnomalyDetectionResult {
  const values = salesHistory.map(h => h.unitsSold)

  if (values.length < settings.minHistoryDays) {
    return {
      anomalies: [],
      stats: {
        mean: calculateMean(values),
        stdDev: 0,
        median: calculateMedian(values),
        totalDays: values.length,
        excludedCount: 0,
        flaggedCount: 0
      }
    }
  }

  const mean = calculateMean(values)
  const stdDev = calculateStdDev(values, mean)
  const median = calculateMedian(values)

  const anomalies: DetectedAnomaly[] = []
  let excludedCount = 0
  let flaggedCount = 0

  for (const entry of salesHistory) {
    const zScore = calculateZScore(entry.unitsSold, mean, stdDev)
    const percentDeviation = calculatePercentDeviation(entry.unitsSold, mean)

    let reason: BlackoutReason | null = null
    let action: BlackoutAction | null = null

    // Check for potential stockout (very low value)
    const isLikelyStockout = entry.unitsSold < mean * 0.1 && entry.unitsSold <= 3

    if (isLikelyStockout && settings.autoExcludeStockouts) {
      reason = 'stockout'
      action = 'exclude'
    }
    // Check for dip (significantly below average)
    else if (zScore < settings.dipThreshold && settings.autoExcludeDips) {
      reason = 'auto-detected-dip'
      action = 'exclude'
    }
    // Check for spike (significantly above average)
    else if (zScore > settings.spikeThreshold && settings.flagSpikesForReview) {
      reason = 'auto-detected-spike'
      action = 'flag-for-review'
    }

    if (reason && action) {
      anomalies.push({
        date: entry.date,
        originalValue: entry.unitsSold,
        zScore: Math.round(zScore * 100) / 100,
        percentDeviation,
        reason,
        action,
        detectionMethod: 'auto-zscore'
      })

      if (action === 'exclude') excludedCount++
      if (action === 'flag-for-review') flaggedCount++
    }
  }

  return {
    anomalies,
    stats: {
      mean: Math.round(mean * 100) / 100,
      stdDev: Math.round(stdDev * 100) / 100,
      median,
      totalDays: values.length,
      excludedCount,
      flaggedCount
    }
  }
}

/**
 * Convert detected anomalies to blackout day records
 */
export function anomaliesToBlackoutDays(
  anomalies: DetectedAnomaly[],
  productId: string,
  productName: string,
  sku: string,
  locationId: string,
  locationName: string
): Omit<BlackoutDay, 'id' | 'createdAt'>[] {
  return anomalies.map(anomaly => ({
    productId,
    sku,
    productName,
    locationId,
    locationName,
    date: anomaly.date,
    reason: anomaly.reason,
    action: anomaly.action,
    detectionMethod: anomaly.detectionMethod,
    zScore: anomaly.zScore,
    percentDeviation: anomaly.percentDeviation,
    originalValue: anomaly.originalValue,
    notes: generateAnomalyNote(anomaly),
    createdBy: 'system' as const
  }))
}

/**
 * Generate human-readable note for an anomaly
 */
function generateAnomalyNote(anomaly: DetectedAnomaly): string {
  const direction = anomaly.zScore < 0 ? 'below' : 'above'
  const absPercent = Math.abs(anomaly.percentDeviation)

  switch (anomaly.reason) {
    case 'stockout':
      return `Only ${anomaly.originalValue} units sold - likely stockout or listing issue`
    case 'auto-detected-dip':
      return `${absPercent}% ${direction} average (z-score: ${anomaly.zScore})`
    case 'auto-detected-spike':
      return `${absPercent}% ${direction} average (z-score: ${anomaly.zScore}) - review recommended`
    default:
      return `Anomaly detected: ${absPercent}% ${direction} average`
  }
}

/**
 * Re-run detection after user toggles a blackout day
 * Returns the impact on forecast (change in daily average)
 */
export function calculateBlackoutImpact(
  salesHistory: SalesHistoryEntry[],
  currentExcluded: Set<string>,
  dateToToggle: string
): { beforeAvg: number; afterAvg: number; change: number; changePercent: number } {
  // Calculate current average
  const beforeValues = salesHistory
    .filter(h => !currentExcluded.has(h.date))
    .map(h => h.unitsSold)
  const beforeAvg = calculateMean(beforeValues)

  // Calculate new average after toggle
  const newExcluded = new Set(currentExcluded)
  if (newExcluded.has(dateToToggle)) {
    newExcluded.delete(dateToToggle)
  } else {
    newExcluded.add(dateToToggle)
  }

  const afterValues = salesHistory
    .filter(h => !newExcluded.has(h.date))
    .map(h => h.unitsSold)
  const afterAvg = calculateMean(afterValues)

  const change = Math.round((afterAvg - beforeAvg) * 100) / 100
  const changePercent = beforeAvg > 0
    ? Math.round(((afterAvg - beforeAvg) / beforeAvg) * 100 * 10) / 10
    : 0

  return {
    beforeAvg: Math.round(beforeAvg * 100) / 100,
    afterAvg: Math.round(afterAvg * 100) / 100,
    change,
    changePercent
  }
}

/**
 * Get dates that should be excluded from forecasting
 */
export function getExcludedDates(blackoutDays: BlackoutDay[]): Set<string> {
  return new Set(
    blackoutDays
      .filter(bd => bd.action === 'exclude')
      .map(bd => bd.date)
  )
}

/**
 * Get dates flagged for review
 */
export function getFlaggedDates(blackoutDays: BlackoutDay[]): Set<string> {
  return new Set(
    blackoutDays
      .filter(bd => bd.action === 'flag-for-review')
      .map(bd => bd.date)
  )
}

/**
 * Format reason for display
 */
export function formatBlackoutReason(reason: BlackoutReason): string {
  switch (reason) {
    case 'stockout':
      return 'Stockout'
    case 'low-inventory':
      return 'Low Inventory'
    case 'promotion':
      return 'Promotion'
    case 'external-event':
      return 'External Event'
    case 'data-error':
      return 'Data Error'
    case 'auto-detected-dip':
      return 'Detected Dip'
    case 'auto-detected-spike':
      return 'Detected Spike'
    case 'manual':
      return 'Manual'
    default:
      return reason
  }
}

/**
 * Get icon name for blackout reason
 */
export function getBlackoutReasonIcon(reason: BlackoutReason): string {
  switch (reason) {
    case 'stockout':
      return 'package-x'
    case 'low-inventory':
      return 'package-minus'
    case 'promotion':
      return 'tag'
    case 'external-event':
      return 'calendar-x'
    case 'data-error':
      return 'alert-circle'
    case 'auto-detected-dip':
      return 'trending-down'
    case 'auto-detected-spike':
      return 'trending-up'
    case 'manual':
      return 'user'
    default:
      return 'circle'
  }
}

/**
 * Get color class for blackout action
 */
export function getBlackoutActionColor(action: BlackoutAction): string {
  switch (action) {
    case 'exclude':
      return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
    case 'flag-for-review':
      return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300'
    case 'include-as-is':
      return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
  }
}
