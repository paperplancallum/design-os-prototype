/**
 * Forecasting Models for Inventory Intelligence
 *
 * Implements four forecasting algorithms:
 * 1. Simple Moving Average (SMA)
 * 2. Exponential Smoothing
 * 3. Seasonal Naive
 * 4. Holt-Winters (Triple Exponential Smoothing)
 */

import type {
  SalesHistoryEntry,
  ForecastPoint,
  ForecastModelType,
  ForecastModelParameters
} from '../../../../../product/sections/inventory-intelligence/types'

export interface ForecastInput {
  salesHistory: SalesHistoryEntry[]
  horizonDays: number
  modelType: ForecastModelType
  parameters: ForecastModelParameters
  excludedDates?: Set<string>
}

export interface ForecastOutput {
  points: ForecastPoint[]
  dailyAverage: number
  weeklyTotal: number
  monthlyTotal: number
}

/**
 * Clean sales history by removing excluded dates and sorting by date
 */
export function cleanSalesHistory(
  history: SalesHistoryEntry[],
  excludedDates: Set<string> = new Set()
): SalesHistoryEntry[] {
  return history
    .filter(entry => !excludedDates.has(entry.date))
    .sort((a, b) => a.date.localeCompare(b.date))
}

/**
 * Extract numeric sales values from history
 */
function getValues(history: SalesHistoryEntry[]): number[] {
  return history.map(h => h.unitsSold)
}

/**
 * Add days to a date string
 */
function addDays(dateStr: string, days: number): string {
  const date = new Date(dateStr)
  date.setDate(date.getDate() + days)
  return date.toISOString().split('T')[0]
}

/**
 * Get day of week (0-6, Sunday = 0)
 */
function getDayOfWeek(dateStr: string): number {
  return new Date(dateStr).getDay()
}

// ============================================================================
// SIMPLE MOVING AVERAGE (SMA)
// ============================================================================

/**
 * Simple Moving Average
 *
 * SMA(t) = (1/n) × Σ(sales[t-n+1] to sales[t])
 *
 * Uses the average of the last n days as the forecast for all future days.
 * Simple but effective for stable products.
 */
export function simpleMovingAverage(
  history: SalesHistoryEntry[],
  windowDays: number,
  horizonDays: number
): ForecastOutput {
  const values = getValues(history)
  const windowSize = Math.min(windowDays, values.length)

  // Calculate average of last windowSize values
  const recentValues = values.slice(-windowSize)
  const average = recentValues.reduce((a, b) => a + b, 0) / recentValues.length

  // Calculate standard deviation for confidence bounds
  const variance = recentValues.reduce((sum, val) => sum + Math.pow(val - average, 2), 0) / recentValues.length
  const stdDev = Math.sqrt(variance)

  // Generate forecast points
  const lastDate = history[history.length - 1].date
  const points: ForecastPoint[] = []

  for (let i = 1; i <= horizonDays; i++) {
    const forecastDate = addDays(lastDate, i)
    // Widen confidence interval as we go further into future
    const widthMultiplier = 1 + (i / horizonDays) * 0.5

    points.push({
      date: forecastDate,
      value: Math.round(average * 100) / 100,
      lowerBound: Math.max(0, Math.round((average - 1.96 * stdDev * widthMultiplier) * 100) / 100),
      upperBound: Math.round((average + 1.96 * stdDev * widthMultiplier) * 100) / 100
    })
  }

  const dailyAverage = average

  return {
    points,
    dailyAverage: Math.round(dailyAverage * 100) / 100,
    weeklyTotal: Math.round(dailyAverage * 7 * 100) / 100,
    monthlyTotal: Math.round(dailyAverage * 30 * 100) / 100
  }
}

// ============================================================================
// EXPONENTIAL SMOOTHING
// ============================================================================

/**
 * Simple Exponential Smoothing
 *
 * F(t+1) = α × Y(t) + (1-α) × F(t)
 *
 * Gives more weight to recent observations. Higher alpha = more reactive to changes.
 */
export function exponentialSmoothing(
  history: SalesHistoryEntry[],
  alpha: number,
  horizonDays: number
): ForecastOutput {
  const values = getValues(history)

  if (values.length === 0) {
    return { points: [], dailyAverage: 0, weeklyTotal: 0, monthlyTotal: 0 }
  }

  // Initialize with first value
  let smoothed = values[0]
  const smoothedValues: number[] = [smoothed]

  // Apply exponential smoothing to historical data
  for (let i = 1; i < values.length; i++) {
    smoothed = alpha * values[i] + (1 - alpha) * smoothed
    smoothedValues.push(smoothed)
  }

  // Final smoothed value is our forecast
  const forecast = smoothed

  // Calculate error for confidence bounds
  const errors: number[] = []
  for (let i = 1; i < values.length; i++) {
    errors.push(Math.abs(values[i] - smoothedValues[i - 1]))
  }
  const meanError = errors.length > 0
    ? errors.reduce((a, b) => a + b, 0) / errors.length
    : forecast * 0.15

  // Generate forecast points
  const lastDate = history[history.length - 1].date
  const points: ForecastPoint[] = []

  for (let i = 1; i <= horizonDays; i++) {
    const forecastDate = addDays(lastDate, i)
    const widthMultiplier = 1 + (i / horizonDays) * 0.5

    points.push({
      date: forecastDate,
      value: Math.round(forecast * 100) / 100,
      lowerBound: Math.max(0, Math.round((forecast - 1.96 * meanError * widthMultiplier) * 100) / 100),
      upperBound: Math.round((forecast + 1.96 * meanError * widthMultiplier) * 100) / 100
    })
  }

  return {
    points,
    dailyAverage: Math.round(forecast * 100) / 100,
    weeklyTotal: Math.round(forecast * 7 * 100) / 100,
    monthlyTotal: Math.round(forecast * 30 * 100) / 100
  }
}

// ============================================================================
// SEASONAL NAIVE
// ============================================================================

/**
 * Seasonal Naive Forecast
 *
 * Uses the same day from the previous period (week or year).
 * Simple but effective for products with strong weekly/yearly patterns.
 */
export function seasonalNaive(
  history: SalesHistoryEntry[],
  seasonType: 'weekly' | 'yearly',
  horizonDays: number
): ForecastOutput {
  const seasonLength = seasonType === 'weekly' ? 7 : 365
  const values = getValues(history)

  if (values.length < seasonLength) {
    // Fallback to simple average if not enough history
    const avg = values.reduce((a, b) => a + b, 0) / values.length
    const lastDate = history[history.length - 1].date
    const points: ForecastPoint[] = []

    for (let i = 1; i <= horizonDays; i++) {
      points.push({
        date: addDays(lastDate, i),
        value: Math.round(avg * 100) / 100,
        lowerBound: Math.max(0, Math.round(avg * 0.7 * 100) / 100),
        upperBound: Math.round(avg * 1.3 * 100) / 100
      })
    }

    return {
      points,
      dailyAverage: Math.round(avg * 100) / 100,
      weeklyTotal: Math.round(avg * 7 * 100) / 100,
      monthlyTotal: Math.round(avg * 30 * 100) / 100
    }
  }

  // Build day-of-week averages for weekly, or use exact date from last year
  const lastDate = history[history.length - 1].date
  const points: ForecastPoint[] = []
  let totalForecast = 0

  if (seasonType === 'weekly') {
    // Calculate average by day of week
    const dayAverages: number[] = [0, 0, 0, 0, 0, 0, 0]
    const dayCounts: number[] = [0, 0, 0, 0, 0, 0, 0]

    history.forEach(entry => {
      const dow = getDayOfWeek(entry.date)
      dayAverages[dow] += entry.unitsSold
      dayCounts[dow]++
    })

    for (let i = 0; i < 7; i++) {
      if (dayCounts[i] > 0) {
        dayAverages[i] = dayAverages[i] / dayCounts[i]
      }
    }

    // Calculate overall variance for bounds
    const overallAvg = values.reduce((a, b) => a + b, 0) / values.length
    const variance = values.reduce((sum, val) => sum + Math.pow(val - overallAvg, 2), 0) / values.length
    const stdDev = Math.sqrt(variance)

    for (let i = 1; i <= horizonDays; i++) {
      const forecastDate = addDays(lastDate, i)
      const dow = getDayOfWeek(forecastDate)
      const forecast = dayAverages[dow] || overallAvg
      totalForecast += forecast

      points.push({
        date: forecastDate,
        value: Math.round(forecast * 100) / 100,
        lowerBound: Math.max(0, Math.round((forecast - 1.5 * stdDev) * 100) / 100),
        upperBound: Math.round((forecast + 1.5 * stdDev) * 100) / 100
      })
    }
  } else {
    // Yearly: use same date from last year
    const historyMap = new Map(history.map(h => [h.date, h.unitsSold]))
    const overallAvg = values.reduce((a, b) => a + b, 0) / values.length
    const variance = values.reduce((sum, val) => sum + Math.pow(val - overallAvg, 2), 0) / values.length
    const stdDev = Math.sqrt(variance)

    for (let i = 1; i <= horizonDays; i++) {
      const forecastDate = addDays(lastDate, i)
      const lastYearDate = addDays(forecastDate, -365)
      const forecast = historyMap.get(lastYearDate) || overallAvg
      totalForecast += forecast

      points.push({
        date: forecastDate,
        value: Math.round(forecast * 100) / 100,
        lowerBound: Math.max(0, Math.round((forecast - 1.5 * stdDev) * 100) / 100),
        upperBound: Math.round((forecast + 1.5 * stdDev) * 100) / 100
      })
    }
  }

  const dailyAverage = totalForecast / horizonDays

  return {
    points,
    dailyAverage: Math.round(dailyAverage * 100) / 100,
    weeklyTotal: Math.round(dailyAverage * 7 * 100) / 100,
    monthlyTotal: Math.round(dailyAverage * 30 * 100) / 100
  }
}

// ============================================================================
// HOLT-WINTERS (TRIPLE EXPONENTIAL SMOOTHING)
// ============================================================================

/**
 * Holt-Winters Triple Exponential Smoothing
 *
 * Level:    L(t) = α(Y(t)/S(t-m)) + (1-α)(L(t-1)+T(t-1))
 * Trend:    T(t) = β(L(t)-L(t-1)) + (1-β)T(t-1)
 * Seasonal: S(t) = γ(Y(t)/L(t)) + (1-γ)S(t-m)
 * Forecast: F(t+h) = (L(t)+h×T(t)) × S(t+h-m)
 *
 * Best for products with both trend AND seasonality.
 * Uses multiplicative seasonality.
 */
export function holtWinters(
  history: SalesHistoryEntry[],
  alpha: number,
  beta: number,
  gamma: number,
  seasonLength: number,
  horizonDays: number
): ForecastOutput {
  const values = getValues(history)

  if (values.length < seasonLength * 2) {
    // Not enough data for seasonal decomposition, fall back to exponential smoothing
    return exponentialSmoothing(history, alpha, horizonDays)
  }

  // Initialize seasonal indices from first season
  const seasonalIndices: number[] = []
  const firstSeasonAvg = values.slice(0, seasonLength).reduce((a, b) => a + b, 0) / seasonLength

  for (let i = 0; i < seasonLength; i++) {
    const index = values[i] / firstSeasonAvg
    seasonalIndices.push(index || 1)
  }

  // Initialize level and trend
  let level = firstSeasonAvg
  let trend = (values.slice(seasonLength, seasonLength * 2).reduce((a, b) => a + b, 0) / seasonLength - firstSeasonAvg) / seasonLength

  // Store for confidence interval calculation
  const fitted: number[] = []

  // Apply Holt-Winters to historical data
  for (let t = seasonLength; t < values.length; t++) {
    const seasonIndex = t % seasonLength
    const actual = values[t]
    const oldLevel = level
    const seasonal = seasonalIndices[seasonIndex]

    // Update level (deseasonalized)
    level = alpha * (actual / seasonal) + (1 - alpha) * (level + trend)

    // Update trend
    trend = beta * (level - oldLevel) + (1 - beta) * trend

    // Update seasonal index
    seasonalIndices[seasonIndex] = gamma * (actual / level) + (1 - gamma) * seasonal

    // Store fitted value
    fitted.push((level + trend) * seasonalIndices[seasonIndex])
  }

  // Calculate forecast error for confidence bounds
  const errors: number[] = []
  for (let i = 0; i < fitted.length; i++) {
    const actualIdx = seasonLength + i
    if (actualIdx < values.length) {
      errors.push(Math.abs(values[actualIdx] - fitted[i]))
    }
  }
  const meanError = errors.length > 0
    ? errors.reduce((a, b) => a + b, 0) / errors.length
    : level * 0.15

  // Generate forecast
  const lastDate = history[history.length - 1].date
  const points: ForecastPoint[] = []
  let totalForecast = 0

  for (let h = 1; h <= horizonDays; h++) {
    const forecastDate = addDays(lastDate, h)
    const seasonIndex = (history.length + h - 1) % seasonLength
    const forecast = (level + h * trend) * seasonalIndices[seasonIndex]
    const positiveForcast = Math.max(0, forecast)
    totalForecast += positiveForcast

    const widthMultiplier = 1 + (h / horizonDays) * 0.7

    points.push({
      date: forecastDate,
      value: Math.round(positiveForcast * 100) / 100,
      lowerBound: Math.max(0, Math.round((positiveForcast - 1.96 * meanError * widthMultiplier) * 100) / 100),
      upperBound: Math.round((positiveForcast + 1.96 * meanError * widthMultiplier) * 100) / 100
    })
  }

  const dailyAverage = totalForecast / horizonDays

  return {
    points,
    dailyAverage: Math.round(dailyAverage * 100) / 100,
    weeklyTotal: Math.round(dailyAverage * 7 * 100) / 100,
    monthlyTotal: Math.round(dailyAverage * 30 * 100) / 100
  }
}

// ============================================================================
// MAIN FORECAST FUNCTION
// ============================================================================

/**
 * Generate forecast using specified model and parameters
 */
export function generateForecast(input: ForecastInput): ForecastOutput {
  const cleanHistory = cleanSalesHistory(input.salesHistory, input.excludedDates)

  if (cleanHistory.length === 0) {
    return {
      points: [],
      dailyAverage: 0,
      weeklyTotal: 0,
      monthlyTotal: 0
    }
  }

  const { modelType, parameters, horizonDays } = input

  switch (modelType) {
    case 'simple-moving-average':
      return simpleMovingAverage(
        cleanHistory,
        parameters.windowDays || 30,
        horizonDays
      )

    case 'exponential-smoothing':
      return exponentialSmoothing(
        cleanHistory,
        parameters.alpha || 0.3,
        horizonDays
      )

    case 'seasonal-naive':
      return seasonalNaive(
        cleanHistory,
        parameters.seasonType || 'weekly',
        horizonDays
      )

    case 'holt-winters':
      return holtWinters(
        cleanHistory,
        parameters.alpha || 0.2,
        parameters.beta || 0.1,
        parameters.gamma || 0.3,
        parameters.seasonLength || 7,
        horizonDays
      )

    default:
      // Fallback to SMA
      return simpleMovingAverage(cleanHistory, 30, horizonDays)
  }
}

/**
 * Run all models and return comparison results
 */
export function compareModels(
  history: SalesHistoryEntry[],
  horizonDays: number,
  excludedDates: Set<string> = new Set()
): Map<ForecastModelType, ForecastOutput> {
  const results = new Map<ForecastModelType, ForecastOutput>()

  const models: Array<{ type: ForecastModelType; params: ForecastModelParameters }> = [
    { type: 'simple-moving-average', params: { windowDays: 30 } },
    { type: 'exponential-smoothing', params: { alpha: 0.3 } },
    { type: 'seasonal-naive', params: { seasonType: 'weekly' } },
    { type: 'holt-winters', params: { alpha: 0.2, beta: 0.1, gamma: 0.3, seasonLength: 7 } }
  ]

  for (const model of models) {
    results.set(model.type, generateForecast({
      salesHistory: history,
      horizonDays,
      modelType: model.type,
      parameters: model.params,
      excludedDates
    }))
  }

  return results
}
