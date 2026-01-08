/**
 * Time Horizon Selector Component
 *
 * Toggle buttons for selecting forecast time horizon.
 * Supports 30 days, 90 days, 6 months, and 12 months.
 */

import * as React from 'react'
import type { ForecastHorizon, ForecastHorizonOption } from '../../../../../product/sections/inventory-intelligence/types'

export interface TimeHorizonSelectorProps {
  options: ForecastHorizonOption[]
  selectedHorizon: ForecastHorizon
  onHorizonChange: (horizon: ForecastHorizon) => void
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const HORIZON_LABELS: Record<ForecastHorizon, string> = {
  short: '30 Days',
  medium: '90 Days',
  long: '6 Months',
  'extra-long': '12 Months'
}

const HORIZON_DESCRIPTIONS: Record<ForecastHorizon, string> = {
  short: 'Near-term planning',
  medium: 'Quarterly planning',
  long: 'Seasonal planning',
  'extra-long': 'Annual planning'
}

export function TimeHorizonSelector({
  options,
  selectedHorizon,
  onHorizonChange,
  disabled = false,
  size = 'md'
}: TimeHorizonSelectorProps) {
  const sizeClasses = {
    sm: 'text-xs px-2.5 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2'
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">
        Forecast Horizon
      </label>

      <div className="inline-flex rounded-lg border border-stone-200 dark:border-stone-700 p-1 bg-stone-100 dark:bg-stone-800">
        {options.map((option) => {
          const isSelected = option.horizon === selectedHorizon

          return (
            <button
              key={option.horizon}
              onClick={() => !disabled && onHorizonChange(option.horizon)}
              disabled={disabled}
              className={`
                ${sizeClasses[size]}
                rounded-md font-medium transition-all
                ${isSelected
                  ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
              title={HORIZON_DESCRIPTIONS[option.horizon]}
            >
              {HORIZON_LABELS[option.horizon]}
            </button>
          )
        })}
      </div>

      {/* Show days count */}
      {options.find(o => o.horizon === selectedHorizon) && (
        <p className="text-xs text-stone-500 dark:text-stone-400">
          {options.find(o => o.horizon === selectedHorizon)!.days} days forecast period
        </p>
      )}
    </div>
  )
}

/**
 * Compact inline horizon selector
 */
export function InlineHorizonSelector({
  options,
  selectedHorizon,
  onHorizonChange,
  disabled = false
}: Omit<TimeHorizonSelectorProps, 'size'>) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-stone-500 dark:text-stone-400">Horizon:</span>
      <div className="flex gap-1">
        {options.map((option) => {
          const isSelected = option.horizon === selectedHorizon
          return (
            <button
              key={option.horizon}
              onClick={() => !disabled && onHorizonChange(option.horizon)}
              disabled={disabled}
              className={`
                px-2 py-0.5 text-xs rounded transition-colors
                ${isSelected
                  ? 'bg-lime-500 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-700'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              {option.days}d
            </button>
          )
        })}
      </div>
    </div>
  )
}

/**
 * Dropdown horizon selector for mobile/compact views
 */
export function HorizonDropdown({
  options,
  selectedHorizon,
  onHorizonChange,
  disabled = false
}: Omit<TimeHorizonSelectorProps, 'size'>) {
  const selectedOption = options.find(o => o.horizon === selectedHorizon)

  return (
    <div className="relative">
      <select
        value={selectedHorizon}
        onChange={(e) => onHorizonChange(e.target.value as ForecastHorizon)}
        disabled={disabled}
        className={`
          w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700
          bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100
          text-sm appearance-none cursor-pointer
          focus:outline-none focus:ring-2 focus:ring-lime-500/50 focus:border-lime-500
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        {options.map((option) => (
          <option key={option.horizon} value={option.horizon}>
            {HORIZON_LABELS[option.horizon]} ({option.days} days)
          </option>
        ))}
      </select>

      {/* Custom dropdown arrow */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <svg className="w-4 h-4 text-stone-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </div>
  )
}

/**
 * Visual horizon timeline
 */
export function HorizonTimeline({
  options,
  selectedHorizon,
  onHorizonChange
}: Omit<TimeHorizonSelectorProps, 'size' | 'disabled'>) {
  const maxDays = Math.max(...options.map(o => o.days))
  const selectedOption = options.find(o => o.horizon === selectedHorizon)

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-stone-700 dark:text-stone-300">
        Forecast Horizon
      </label>

      <div className="relative pt-6 pb-2">
        {/* Timeline bar */}
        <div className="h-2 bg-stone-200 dark:bg-stone-700 rounded-full">
          {selectedOption && (
            <div
              className="h-full bg-lime-500 rounded-full transition-all"
              style={{ width: `${(selectedOption.days / maxDays) * 100}%` }}
            />
          )}
        </div>

        {/* Markers */}
        {options.map((option) => {
          const position = (option.days / maxDays) * 100
          const isSelected = option.horizon === selectedHorizon

          return (
            <button
              key={option.horizon}
              onClick={() => onHorizonChange(option.horizon)}
              className="absolute -translate-x-1/2"
              style={{ left: `${position}%`, top: 0 }}
            >
              <div className={`
                px-2 py-1 rounded text-xs font-medium whitespace-nowrap
                ${isSelected
                  ? 'bg-lime-500 text-white'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-700'
                }
              `}>
                {HORIZON_LABELS[option.horizon]}
              </div>
              <div className={`
                w-3 h-3 mx-auto mt-1 rounded-full border-2
                ${isSelected
                  ? 'bg-lime-500 border-lime-500'
                  : 'bg-white dark:bg-stone-900 border-stone-300 dark:border-stone-600'
                }
              `} />
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default TimeHorizonSelector
