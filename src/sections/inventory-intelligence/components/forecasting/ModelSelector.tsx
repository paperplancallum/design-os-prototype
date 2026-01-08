/**
 * Model Selector Component
 *
 * Card grid for selecting and comparing forecast models.
 * Shows accuracy metrics and highlights the recommended model.
 */

import * as React from 'react'
import type {
  ForecastModelConfig,
  ForecastResult,
  ForecastModelType
} from '../../../../../product/sections/inventory-intelligence/types'
import { getAccuracyRating, getAccuracyColor, formatMAPE } from '../../utils/forecasting'

export interface ModelSelectorProps {
  modelConfigs: ForecastModelConfig[]
  forecastResults: ForecastResult[]
  selectedModels: ForecastModelType[]
  onModelToggle: (modelType: ForecastModelType) => void
  recommendedModel?: ForecastModelType | null
}

interface ModelCardData {
  config: ForecastModelConfig
  result?: ForecastResult
  isSelected: boolean
  isRecommended: boolean
}

const MODEL_DESCRIPTIONS: Record<ForecastModelType, string> = {
  'simple-moving-average': 'Average of recent days. Best for stable products.',
  'exponential-smoothing': 'More weight on recent data. Adapts to changes quickly.',
  'seasonal-naive': 'Uses same day from previous period. Good for patterns.',
  'holt-winters': 'Captures trend + seasonality. Most sophisticated model.'
}

const MODEL_ICONS: Record<ForecastModelType, React.ReactNode> = {
  'simple-moving-average': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 12h16" />
      <circle cx="8" cy="12" r="2" fill="currentColor" />
      <circle cx="16" cy="12" r="2" fill="currentColor" />
    </svg>
  ),
  'exponential-smoothing': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 18 L8 14 L12 16 L16 8 L20 4" />
    </svg>
  ),
  'seasonal-naive': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 16 L8 8 L12 16 L16 8 L20 16" />
    </svg>
  ),
  'holt-winters': (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 16 Q8 4 12 12 Q16 20 20 8" />
    </svg>
  )
}

export function ModelSelector({
  modelConfigs,
  forecastResults,
  selectedModels,
  onModelToggle,
  recommendedModel
}: ModelSelectorProps) {
  // Build card data
  const cards: ModelCardData[] = React.useMemo(() => {
    const resultMap = new Map(forecastResults.map(r => [r.modelType, r]))

    return modelConfigs.map(config => ({
      config,
      result: resultMap.get(config.type),
      isSelected: selectedModels.includes(config.type),
      isRecommended: config.type === recommendedModel
    }))
  }, [modelConfigs, forecastResults, selectedModels, recommendedModel])

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-stone-700 dark:text-stone-300">
        Model Comparison
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cards.map(card => {
          const accuracy = card.result?.accuracy
          const rating = accuracy ? getAccuracyRating(accuracy.mape) : null
          const ratingColor = rating ? getAccuracyColor(rating) : ''

          return (
            <button
              key={card.config.id}
              onClick={() => onModelToggle(card.config.type)}
              className={`
                relative text-left p-4 rounded-lg border transition-all
                ${card.isSelected
                  ? 'border-lime-500 dark:border-lime-400 bg-lime-50/50 dark:bg-lime-900/20'
                  : 'border-stone-200 dark:border-stone-700 hover:border-stone-300 dark:hover:border-stone-600'
                }
                ${card.isRecommended ? 'ring-2 ring-lime-500/50 dark:ring-lime-400/50' : ''}
              `}
            >
              {/* Recommended badge */}
              {card.isRecommended && (
                <div className="absolute -top-2 -right-2 px-2 py-0.5 text-xs font-medium rounded-full bg-lime-500 text-white">
                  Best
                </div>
              )}

              {/* Checkbox */}
              <div className="absolute top-4 left-4">
                <div className={`
                  w-5 h-5 rounded border-2 flex items-center justify-center transition-colors
                  ${card.isSelected
                    ? 'bg-lime-500 border-lime-500'
                    : 'border-stone-300 dark:border-stone-600'
                  }
                `}>
                  {card.isSelected && (
                    <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="pl-8">
                {/* Icon and name */}
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-stone-500 dark:text-stone-400">
                    {MODEL_ICONS[card.config.type]}
                  </span>
                  <span className="font-medium text-stone-900 dark:text-stone-100">
                    {card.config.name}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-stone-500 dark:text-stone-400 mb-2">
                  {MODEL_DESCRIPTIONS[card.config.type]}
                </p>

                {/* Accuracy metrics */}
                {accuracy && (
                  <div className="flex items-center gap-2">
                    <span className={`
                      px-2 py-0.5 text-xs font-medium rounded-full
                      ${ratingColor}
                    `}>
                      MAPE: {formatMAPE(accuracy.mape)}
                    </span>
                    {accuracy.bias !== 0 && (
                      <span className="text-xs text-stone-500 dark:text-stone-400">
                        {accuracy.bias > 0 ? '+' : ''}{accuracy.bias.toFixed(1)} bias
                      </span>
                    )}
                  </div>
                )}

                {/* Daily forecast preview */}
                {card.result && (
                  <div className="mt-2 text-xs text-stone-600 dark:text-stone-400">
                    ~{Math.round(card.result.dailyAverage)} units/day
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 pt-2 text-xs text-stone-500 dark:text-stone-400">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span>&lt;10% Excellent</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-lime-500" />
          <span>10-20% Good</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <span>20-30% OK</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span>&gt;30% Poor</span>
        </div>
      </div>
    </div>
  )
}

export default ModelSelector
