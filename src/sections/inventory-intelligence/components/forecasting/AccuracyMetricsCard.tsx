/**
 * Accuracy Metrics Card Component
 *
 * Displays forecast accuracy metrics (MAPE, MAE, bias, RMSE)
 * with color-coded rating and interpretation.
 */

import * as React from 'react'
import type { ForecastAccuracyMetrics, AccuracyRating } from '../../../../../product/sections/inventory-intelligence/types'
import {
  getAccuracyRating,
  getAccuracyColor,
  formatMAPE,
  formatBias,
  interpretBias,
  calculateConfidenceScore
} from '../../utils/forecasting'

export interface AccuracyMetricsCardProps {
  metrics: ForecastAccuracyMetrics
  modelName?: string
  isRecommended?: boolean
  compact?: boolean
}

const RATING_LABELS: Record<AccuracyRating, string> = {
  excellent: 'Excellent',
  good: 'Good',
  acceptable: 'Acceptable',
  poor: 'Poor'
}

export function AccuracyMetricsCard({
  metrics,
  modelName,
  isRecommended,
  compact = false
}: AccuracyMetricsCardProps) {
  const rating = getAccuracyRating(metrics.mape)
  const ratingColor = getAccuracyColor(rating)
  const confidenceScore = calculateConfidenceScore(metrics)
  const biasInterpretation = interpretBias(metrics.bias)

  if (compact) {
    return (
      <div className={`
        inline-flex items-center gap-2 px-3 py-1.5 rounded-lg
        ${ratingColor}
      `}>
        <span className="font-medium">{formatMAPE(metrics.mape)}</span>
        <span className="text-xs opacity-80">{RATING_LABELS[rating]}</span>
        {isRecommended && (
          <span className="text-xs">★</span>
        )}
      </div>
    )
  }

  return (
    <div className={`
      p-4 rounded-lg border
      ${isRecommended
        ? 'border-lime-500/50 dark:border-lime-400/50 bg-lime-50/30 dark:bg-lime-900/10'
        : 'border-stone-200 dark:border-stone-700 bg-stone-50/50 dark:bg-stone-800/50'
      }
    `}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {modelName && (
            <h4 className="font-medium text-stone-900 dark:text-stone-100">
              {modelName}
            </h4>
          )}
          {isRecommended && (
            <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-lime-500 text-white">
              Recommended
            </span>
          )}
        </div>

        {/* Confidence score gauge */}
        <div className="flex items-center gap-2">
          <div className="w-16 h-2 bg-stone-200 dark:bg-stone-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                confidenceScore >= 70 ? 'bg-green-500' :
                confidenceScore >= 50 ? 'bg-lime-500' :
                confidenceScore >= 30 ? 'bg-yellow-500' :
                'bg-red-500'
              }`}
              style={{ width: `${confidenceScore}%` }}
            />
          </div>
          <span className="text-xs text-stone-500 dark:text-stone-400">
            {confidenceScore}%
          </span>
        </div>
      </div>

      {/* Main MAPE display */}
      <div className={`
        mb-4 p-3 rounded-lg text-center
        ${ratingColor}
      `}>
        <div className="text-3xl font-bold">
          {formatMAPE(metrics.mape)}
        </div>
        <div className="text-sm font-medium mt-1">
          {RATING_LABELS[rating]} Accuracy
        </div>
      </div>

      {/* Other metrics grid */}
      <div className="grid grid-cols-3 gap-3 text-center">
        {/* MAE */}
        <div>
          <div className="text-lg font-semibold text-stone-900 dark:text-stone-100">
            {metrics.mae.toFixed(1)}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400">
            MAE (units)
          </div>
        </div>

        {/* Bias */}
        <div>
          <div className={`text-lg font-semibold ${
            Math.abs(metrics.bias) < 2 ? 'text-stone-900 dark:text-stone-100' :
            metrics.bias > 0 ? 'text-orange-600 dark:text-orange-400' :
            'text-blue-600 dark:text-blue-400'
          }`}>
            {metrics.bias > 0 ? '+' : ''}{metrics.bias.toFixed(1)}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400">
            Bias
          </div>
        </div>

        {/* RMSE */}
        <div>
          <div className="text-lg font-semibold text-stone-900 dark:text-stone-100">
            {metrics.rmse.toFixed(1)}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400">
            RMSE
          </div>
        </div>
      </div>

      {/* Bias interpretation */}
      {Math.abs(metrics.bias) >= 2 && (
        <div className={`
          mt-3 px-3 py-2 rounded text-xs
          ${metrics.bias > 0
            ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300'
            : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
          }
        `}>
          <strong>{biasInterpretation}:</strong> {metrics.bias > 0
            ? 'Forecasts tend to be higher than actual sales'
            : 'Forecasts tend to be lower than actual sales'
          }
        </div>
      )}
    </div>
  )
}

/**
 * Compact metric pill for inline display
 */
export function AccuracyPill({
  mape,
  label
}: {
  mape: number
  label?: string
}) {
  const rating = getAccuracyRating(mape)
  const ratingColor = getAccuracyColor(rating)

  return (
    <span className={`
      inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium
      ${ratingColor}
    `}>
      {label && <span className="opacity-80">{label}:</span>}
      {formatMAPE(mape)}
    </span>
  )
}

/**
 * Mini metrics display for compact views
 */
export function MiniMetrics({
  metrics
}: {
  metrics: ForecastAccuracyMetrics
}) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <AccuracyPill mape={metrics.mape} label="MAPE" />
      <span className="text-stone-500 dark:text-stone-400">
        MAE: {metrics.mae.toFixed(0)}
      </span>
      <span className={`
        ${metrics.bias > 0 ? 'text-orange-500' : metrics.bias < 0 ? 'text-blue-500' : 'text-stone-500'}
      `}>
        {metrics.bias > 0 ? '+' : ''}{metrics.bias.toFixed(1)} bias
      </span>
    </div>
  )
}

export default AccuracyMetricsCard
