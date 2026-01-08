/**
 * Forecast Adjustment Utilities
 *
 * Apply manual adjustments to forecasts:
 * - Percentage adjustments (+/- %)
 * - Absolute daily adjustments (+/- units/day)
 * - Seasonal overrides (specific months)
 * - Caps and floors
 */

import type {
  ForecastPoint,
  ForecastAdjustment,
  AdjustmentType
} from '../../../../../product/sections/inventory-intelligence/types'

export interface AdjustmentImpact {
  originalTotal: number
  adjustedTotal: number
  impactUnits: number
  impactPercent: number
  affectedDays: number
}

/**
 * Check if a date falls within an adjustment's date range
 */
function isDateInRange(date: string, startDate: string, endDate: string): boolean {
  return date >= startDate && date <= endDate
}

/**
 * Get month from date string (1-12)
 */
function getMonth(date: string): number {
  return new Date(date).getMonth() + 1
}

/**
 * Apply a single adjustment to a forecast point
 */
function applyAdjustmentToPoint(
  point: ForecastPoint,
  adjustment: ForecastAdjustment
): ForecastPoint {
  // Check if this point falls within the adjustment's date range
  if (!isDateInRange(point.date, adjustment.startDate, adjustment.endDate)) {
    return point
  }

  // For seasonal overrides, check if month matches
  if (adjustment.type === 'seasonal-override' && adjustment.affectedMonths) {
    const pointMonth = getMonth(point.date)
    if (!adjustment.affectedMonths.includes(pointMonth)) {
      return point
    }
  }

  let newValue = point.value
  let newLower = point.lowerBound
  let newUpper = point.upperBound

  switch (adjustment.type) {
    case 'percentage':
      // Multiply by (1 + percentage/100)
      const multiplier = 1 + adjustment.value / 100
      newValue = point.value * multiplier
      newLower = point.lowerBound * multiplier
      newUpper = point.upperBound * multiplier
      break

    case 'absolute-daily':
      // Add/subtract fixed units
      newValue = point.value + adjustment.value
      newLower = point.lowerBound + adjustment.value
      newUpper = point.upperBound + adjustment.value
      break

    case 'seasonal-override':
      // Replace with seasonal multiplier
      const seasonalMultiplier = adjustment.value / 100
      newValue = point.value * seasonalMultiplier
      newLower = point.lowerBound * seasonalMultiplier
      newUpper = point.upperBound * seasonalMultiplier
      break

    case 'cap':
      // Maximum value
      if (point.value > adjustment.value) {
        newValue = adjustment.value
        newLower = Math.min(point.lowerBound, adjustment.value)
        newUpper = adjustment.value
      }
      break

    case 'floor':
      // Minimum value
      if (point.value < adjustment.value) {
        newValue = adjustment.value
        newLower = adjustment.value
        newUpper = Math.max(point.upperBound, adjustment.value)
      }
      break
  }

  // Ensure non-negative values
  return {
    date: point.date,
    value: Math.max(0, Math.round(newValue * 100) / 100),
    lowerBound: Math.max(0, Math.round(newLower * 100) / 100),
    upperBound: Math.max(0, Math.round(newUpper * 100) / 100)
  }
}

/**
 * Apply all active adjustments to a forecast
 *
 * Adjustments are applied in priority order (lower priority number = applied first)
 */
export function applyAdjustments(
  points: ForecastPoint[],
  adjustments: ForecastAdjustment[]
): ForecastPoint[] {
  // Filter to only active adjustments and sort by priority
  const activeAdjustments = adjustments
    .filter(a => a.isActive)
    .sort((a, b) => a.priority - b.priority)

  if (activeAdjustments.length === 0) {
    return points
  }

  // Apply each adjustment in order
  let adjustedPoints = [...points]

  for (const adjustment of activeAdjustments) {
    adjustedPoints = adjustedPoints.map(point =>
      applyAdjustmentToPoint(point, adjustment)
    )
  }

  return adjustedPoints
}

/**
 * Calculate the impact of applying adjustments
 */
export function calculateAdjustmentImpact(
  originalPoints: ForecastPoint[],
  adjustedPoints: ForecastPoint[]
): AdjustmentImpact {
  const originalTotal = originalPoints.reduce((sum, p) => sum + p.value, 0)
  const adjustedTotal = adjustedPoints.reduce((sum, p) => sum + p.value, 0)
  const impactUnits = adjustedTotal - originalTotal

  // Count days where value changed
  let affectedDays = 0
  for (let i = 0; i < originalPoints.length; i++) {
    if (Math.abs(originalPoints[i].value - adjustedPoints[i].value) > 0.01) {
      affectedDays++
    }
  }

  return {
    originalTotal: Math.round(originalTotal * 100) / 100,
    adjustedTotal: Math.round(adjustedTotal * 100) / 100,
    impactUnits: Math.round(impactUnits * 100) / 100,
    impactPercent: originalTotal > 0
      ? Math.round((impactUnits / originalTotal) * 100 * 10) / 10
      : 0,
    affectedDays
  }
}

/**
 * Preview the impact of a single adjustment before applying
 */
export function previewAdjustment(
  points: ForecastPoint[],
  existingAdjustments: ForecastAdjustment[],
  newAdjustment: Omit<ForecastAdjustment, 'id' | 'createdAt'>
): {
  before: ForecastPoint[]
  after: ForecastPoint[]
  impact: AdjustmentImpact
} {
  // Current state with existing adjustments
  const before = applyAdjustments(points, existingAdjustments)

  // State after adding new adjustment
  const allAdjustments = [
    ...existingAdjustments,
    { ...newAdjustment, id: 'preview', createdAt: new Date().toISOString() }
  ]
  const after = applyAdjustments(points, allAdjustments)

  return {
    before,
    after,
    impact: calculateAdjustmentImpact(before, after)
  }
}

/**
 * Validate an adjustment configuration
 */
export function validateAdjustment(
  adjustment: Partial<ForecastAdjustment>
): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!adjustment.type) {
    errors.push('Adjustment type is required')
  }

  if (adjustment.value === undefined || adjustment.value === null) {
    errors.push('Value is required')
  }

  if (!adjustment.startDate) {
    errors.push('Start date is required')
  }

  if (!adjustment.endDate) {
    errors.push('End date is required')
  }

  if (adjustment.startDate && adjustment.endDate) {
    if (adjustment.startDate > adjustment.endDate) {
      errors.push('Start date must be before end date')
    }
  }

  if (adjustment.type === 'seasonal-override') {
    if (!adjustment.affectedMonths || adjustment.affectedMonths.length === 0) {
      errors.push('At least one month must be selected for seasonal override')
    }
  }

  if (adjustment.type === 'cap' && adjustment.value !== undefined && adjustment.value < 0) {
    errors.push('Cap value must be non-negative')
  }

  if (adjustment.type === 'floor' && adjustment.value !== undefined && adjustment.value < 0) {
    errors.push('Floor value must be non-negative')
  }

  if (!adjustment.reason || adjustment.reason.trim() === '') {
    errors.push('Reason is required')
  }

  return {
    valid: errors.length === 0,
    errors
  }
}

/**
 * Format adjustment type for display
 */
export function formatAdjustmentType(type: AdjustmentType): string {
  switch (type) {
    case 'percentage':
      return 'Percentage'
    case 'absolute-daily':
      return 'Daily Units'
    case 'seasonal-override':
      return 'Seasonal Override'
    case 'cap':
      return 'Maximum Cap'
    case 'floor':
      return 'Minimum Floor'
    default:
      return type
  }
}

/**
 * Format adjustment value for display
 */
export function formatAdjustmentValue(type: AdjustmentType, value: number): string {
  switch (type) {
    case 'percentage':
      return `${value > 0 ? '+' : ''}${value}%`
    case 'absolute-daily':
      return `${value > 0 ? '+' : ''}${value} units/day`
    case 'seasonal-override':
      return `${value}% of baseline`
    case 'cap':
      return `Max ${value} units/day`
    case 'floor':
      return `Min ${value} units/day`
    default:
      return String(value)
  }
}

/**
 * Get month name from number
 */
export function getMonthName(month: number): string {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]
  return months[month - 1] || ''
}

/**
 * Format affected months for display
 */
export function formatAffectedMonths(months: number[] | undefined): string {
  if (!months || months.length === 0) return ''
  if (months.length === 12) return 'All months'

  return months.map(getMonthName).join(', ')
}

/**
 * Generate suggested adjustments based on common patterns
 */
export function suggestAdjustments(
  productName: string
): Array<{
  type: AdjustmentType
  description: string
  suggestedValue: number
  suggestedMonths?: number[]
}> {
  return [
    {
      type: 'percentage',
      description: 'Holiday season boost (Nov-Dec)',
      suggestedValue: 30,
      suggestedMonths: [11, 12]
    },
    {
      type: 'percentage',
      description: 'Prime Day / Black Friday spike',
      suggestedValue: 100,
    },
    {
      type: 'percentage',
      description: 'Post-holiday dip (Jan)',
      suggestedValue: -20,
      suggestedMonths: [1]
    },
    {
      type: 'absolute-daily',
      description: 'New product launch boost',
      suggestedValue: 50,
    },
    {
      type: 'seasonal-override',
      description: 'Summer season (Jun-Aug)',
      suggestedValue: 120,
      suggestedMonths: [6, 7, 8]
    }
  ]
}

/**
 * Calculate daily average from forecast points
 */
export function calculateDailyAverage(points: ForecastPoint[]): number {
  if (points.length === 0) return 0
  const total = points.reduce((sum, p) => sum + p.value, 0)
  return Math.round((total / points.length) * 100) / 100
}

/**
 * Calculate totals from forecast points
 */
export function calculateTotals(points: ForecastPoint[]): {
  daily: number
  weekly: number
  monthly: number
  total: number
} {
  const total = points.reduce((sum, p) => sum + p.value, 0)
  const daily = points.length > 0 ? total / points.length : 0

  return {
    daily: Math.round(daily * 100) / 100,
    weekly: Math.round(daily * 7 * 100) / 100,
    monthly: Math.round(daily * 30 * 100) / 100,
    total: Math.round(total * 100) / 100
  }
}
