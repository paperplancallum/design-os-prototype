/**
 * Forecast Accuracy Metrics
 *
 * Calculates accuracy metrics for forecast evaluation:
 * - MAPE: Mean Absolute Percentage Error
 * - MAE: Mean Absolute Error
 * - RMSE: Root Mean Square Error
 * - Bias: Over/under forecasting tendency
 */

import type {
  SalesHistoryEntry,
  ForecastPoint,
  ForecastAccuracyMetrics,
  AccuracyRating
} from '../../../../../product/sections/inventory-intelligence/types'

export interface BacktestInput {
  /** Full historical sales data */
  salesHistory: SalesHistoryEntry[]
  /** Forecast function to evaluate */
  forecastFn: (history: SalesHistoryEntry[], horizon: number) => { points: ForecastPoint[] }
  /** Number of periods to hold out for testing */
  testPeriods: number
  /** Dates to exclude from training */
  excludedDates?: Set<string>
}

/**
 * Calculate MAPE (Mean Absolute Percentage Error)
 *
 * MAPE = (100/n) × Σ|Actual - Forecast| / Actual
 *
 * Lower is better. < 10% is excellent, > 30% is poor.
 * Note: Excludes zero actuals to avoid division by zero.
 */
export function calculateMAPE(actuals: number[], forecasts: number[]): number {
  if (actuals.length === 0 || actuals.length !== forecasts.length) {
    return 0
  }

  let sum = 0
  let count = 0

  for (let i = 0; i < actuals.length; i++) {
    if (actuals[i] !== 0) {
      sum += Math.abs((actuals[i] - forecasts[i]) / actuals[i])
      count++
    }
  }

  if (count === 0) return 0
  return Math.round((sum / count) * 100 * 100) / 100
}

/**
 * Calculate MAE (Mean Absolute Error)
 *
 * MAE = (1/n) × Σ|Actual - Forecast|
 *
 * Average error in the same units as the data.
 */
export function calculateMAE(actuals: number[], forecasts: number[]): number {
  if (actuals.length === 0 || actuals.length !== forecasts.length) {
    return 0
  }

  const sum = actuals.reduce((acc, actual, i) => {
    return acc + Math.abs(actual - forecasts[i])
  }, 0)

  return Math.round((sum / actuals.length) * 100) / 100
}

/**
 * Calculate RMSE (Root Mean Square Error)
 *
 * RMSE = √[(1/n) × Σ(Actual - Forecast)²]
 *
 * Penalizes large errors more heavily than MAE.
 */
export function calculateRMSE(actuals: number[], forecasts: number[]): number {
  if (actuals.length === 0 || actuals.length !== forecasts.length) {
    return 0
  }

  const sumSquares = actuals.reduce((acc, actual, i) => {
    return acc + Math.pow(actual - forecasts[i], 2)
  }, 0)

  return Math.round(Math.sqrt(sumSquares / actuals.length) * 100) / 100
}

/**
 * Calculate Bias
 *
 * Bias = (1/n) × Σ(Forecast - Actual)
 *
 * Positive = over-forecasting (forecasts too high)
 * Negative = under-forecasting (forecasts too low)
 */
export function calculateBias(actuals: number[], forecasts: number[]): number {
  if (actuals.length === 0 || actuals.length !== forecasts.length) {
    return 0
  }

  const sum = forecasts.reduce((acc, forecast, i) => {
    return acc + (forecast - actuals[i])
  }, 0)

  return Math.round((sum / actuals.length) * 100) / 100
}

/**
 * Calculate all accuracy metrics
 */
export function calculateAccuracyMetrics(
  actuals: number[],
  forecasts: number[]
): ForecastAccuracyMetrics {
  return {
    mape: calculateMAPE(actuals, forecasts),
    mae: calculateMAE(actuals, forecasts),
    rmse: calculateRMSE(actuals, forecasts),
    bias: calculateBias(actuals, forecasts)
  }
}

/**
 * Get accuracy rating based on MAPE
 *
 * | MAPE | Rating |
 * |------|--------|
 * | < 10% | excellent |
 * | 10-20% | good |
 * | 20-30% | acceptable |
 * | > 30% | poor |
 */
export function getAccuracyRating(mape: number): AccuracyRating {
  if (mape < 10) return 'excellent'
  if (mape < 20) return 'good'
  if (mape < 30) return 'acceptable'
  return 'poor'
}

/**
 * Get color class for accuracy rating
 */
export function getAccuracyColor(rating: AccuracyRating): string {
  switch (rating) {
    case 'excellent':
      return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30'
    case 'good':
      return 'text-lime-600 dark:text-lime-400 bg-lime-50 dark:bg-lime-900/30'
    case 'acceptable':
      return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/30'
    case 'poor':
      return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30'
  }
}

/**
 * Perform backtesting to evaluate forecast accuracy
 *
 * Splits data into training and test sets, generates forecast on training data,
 * and compares to actual values in test set.
 */
export function backtest(input: BacktestInput): ForecastAccuracyMetrics {
  const { salesHistory, forecastFn, testPeriods, excludedDates = new Set() } = input

  // Filter excluded dates and sort
  const cleanHistory = salesHistory
    .filter(entry => !excludedDates.has(entry.date))
    .sort((a, b) => a.date.localeCompare(b.date))

  if (cleanHistory.length <= testPeriods) {
    return { mape: 0, mae: 0, rmse: 0, bias: 0 }
  }

  // Split into training and test sets
  const trainingData = cleanHistory.slice(0, -testPeriods)
  const testData = cleanHistory.slice(-testPeriods)

  // Generate forecast for test period
  const forecastResult = forecastFn(trainingData, testPeriods)

  // Extract actuals and forecasts
  const actuals = testData.map(d => d.unitsSold)
  const forecasts = forecastResult.points.map(p => p.value)

  return calculateAccuracyMetrics(actuals, forecasts)
}

/**
 * Find the best performing model based on MAPE
 */
export function findBestModel<T extends string>(
  results: Map<T, { accuracy: ForecastAccuracyMetrics }>
): T | null {
  let bestModel: T | null = null
  let lowestMAPE = Infinity

  results.forEach((result, modelType) => {
    if (result.accuracy.mape < lowestMAPE && result.accuracy.mape > 0) {
      lowestMAPE = result.accuracy.mape
      bestModel = modelType
    }
  })

  return bestModel
}

/**
 * Calculate improvement percentage between two MAPE values
 */
export function calculateImprovement(baseMAPE: number, newMAPE: number): number {
  if (baseMAPE === 0) return 0
  return Math.round(((baseMAPE - newMAPE) / baseMAPE) * 100 * 10) / 10
}

/**
 * Format MAPE for display
 */
export function formatMAPE(mape: number): string {
  return `${mape.toFixed(1)}%`
}

/**
 * Format bias for display
 */
export function formatBias(bias: number): string {
  const prefix = bias > 0 ? '+' : ''
  return `${prefix}${bias.toFixed(1)} units/day`
}

/**
 * Get bias interpretation text
 */
export function interpretBias(bias: number): string {
  if (Math.abs(bias) < 1) return 'Neutral'
  if (bias > 0) return 'Over-forecasting'
  return 'Under-forecasting'
}

/**
 * Calculate confidence score (0-100) based on multiple metrics
 */
export function calculateConfidenceScore(metrics: ForecastAccuracyMetrics): number {
  // Weight MAPE most heavily
  const mapeScore = Math.max(0, 100 - metrics.mape * 2)

  // Factor in bias (penalize large biases)
  const biasScore = Math.max(0, 100 - Math.abs(metrics.bias) * 5)

  // Weighted average
  return Math.round(mapeScore * 0.7 + biasScore * 0.3)
}
