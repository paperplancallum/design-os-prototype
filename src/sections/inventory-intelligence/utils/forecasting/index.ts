/**
 * Forecasting Utilities Index
 *
 * Export all forecasting-related utilities for the Inventory Intelligence section.
 */

// Forecasting Models
export {
  generateForecast,
  compareModels,
  cleanSalesHistory,
  simpleMovingAverage,
  exponentialSmoothing,
  seasonalNaive,
  holtWinters,
  type ForecastInput,
  type ForecastOutput
} from './models'

// Accuracy Metrics
export {
  calculateMAPE,
  calculateMAE,
  calculateRMSE,
  calculateBias,
  calculateAccuracyMetrics,
  getAccuracyRating,
  getAccuracyColor,
  backtest,
  findBestModel,
  calculateImprovement,
  formatMAPE,
  formatBias,
  interpretBias,
  calculateConfidenceScore,
  type BacktestInput
} from './accuracy'

// Anomaly Detection
export {
  detectAnomalies,
  anomaliesToBlackoutDays,
  calculateBlackoutImpact,
  getExcludedDates,
  getFlaggedDates,
  formatBlackoutReason,
  getBlackoutReasonIcon,
  getBlackoutActionColor,
  defaultSettings,
  defaultSettings as defaultAnomalySettings,
  type DetectedAnomaly,
  type AnomalyDetectionResult
} from './anomalyDetection'

// Adjustments
export {
  applyAdjustments,
  calculateAdjustmentImpact,
  previewAdjustment,
  validateAdjustment,
  formatAdjustmentType,
  formatAdjustmentValue,
  getMonthName,
  formatAffectedMonths,
  suggestAdjustments,
  calculateDailyAverage,
  calculateTotals,
  type AdjustmentImpact
} from './adjustments'
