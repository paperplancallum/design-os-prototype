/**
 * Blackout Row Component
 *
 * List item for a single blackout day with toggle and details.
 */

import * as React from 'react'
import type { BlackoutDay, BlackoutAction } from '../../../../../product/sections/inventory-intelligence/types'
import { formatBlackoutReason, getBlackoutActionColor } from '../../utils/forecasting'

export interface BlackoutRowProps {
  blackoutDay: BlackoutDay
  onActionChange?: (date: string, newAction: BlackoutAction) => void
  onDelete?: (date: string) => void
  impactPreview?: {
    beforeAvg: number
    afterAvg: number
    change: number
    changePercent: number
  } | null
  compact?: boolean
}

export function BlackoutRow({
  blackoutDay,
  onActionChange,
  onDelete,
  impactPreview,
  compact = false
}: BlackoutRowProps) {
  const [showDetails, setShowDetails] = React.useState(false)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', {
      weekday: compact ? undefined : 'short',
      month: 'short',
      day: 'numeric'
    })
  }

  const actionColor = getBlackoutActionColor(blackoutDay.action)

  // Icon based on reason
  const reasonIcon = () => {
    switch (blackoutDay.reason) {
      case 'stockout':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <line x1="4" y1="19" x2="20" y2="5" />
          </svg>
        )
      case 'auto-detected-dip':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
            <polyline points="17 18 23 18 23 12" />
          </svg>
        )
      case 'auto-detected-spike':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
        )
      case 'promotion':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
          </svg>
        )
      default:
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        )
    }
  }

  if (compact) {
    return (
      <div className={`
        flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm
        ${actionColor}
      `}>
        <span className="opacity-70">{reasonIcon()}</span>
        <span className="font-medium">{formatDate(blackoutDay.date)}</span>
        <span className="opacity-70">—</span>
        <span>{formatBlackoutReason(blackoutDay.reason)}</span>
        {blackoutDay.originalValue !== undefined && (
          <span className="opacity-70">({blackoutDay.originalValue} units)</span>
        )}
      </div>
    )
  }

  return (
    <div className={`
      border rounded-lg overflow-hidden transition-all
      ${blackoutDay.action === 'flag-for-review'
        ? 'border-orange-300 dark:border-orange-700'
        : 'border-stone-200 dark:border-stone-700'
      }
    `}>
      {/* Main row */}
      <div
        className={`
          flex items-center gap-3 px-4 py-3 cursor-pointer
          ${actionColor.replace('text-', 'bg-').replace('600', '50').replace('700', '900/10')}
          hover:opacity-90 transition-opacity
        `}
        onClick={() => setShowDetails(!showDetails)}
      >
        {/* Icon */}
        <span className={`
          flex-shrink-0
          ${actionColor.split(' ')[0]}
        `}>
          {reasonIcon()}
        </span>

        {/* Date and reason */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-stone-900 dark:text-stone-100">
              {formatDate(blackoutDay.date)}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-xs ${actionColor}`}>
              {blackoutDay.action === 'exclude' ? 'Excluded' :
               blackoutDay.action === 'flag-for-review' ? 'Review' :
               'Included'}
            </span>
          </div>
          <div className="text-sm text-stone-500 dark:text-stone-400 truncate">
            {formatBlackoutReason(blackoutDay.reason)}
            {blackoutDay.originalValue !== undefined && ` — ${blackoutDay.originalValue} units`}
          </div>
        </div>

        {/* Z-score if available */}
        {blackoutDay.zScore !== undefined && (
          <div className="flex-shrink-0 text-right">
            <div className="text-sm font-medium text-stone-600 dark:text-stone-400">
              z={blackoutDay.zScore.toFixed(1)}
            </div>
            {blackoutDay.percentDeviation !== undefined && (
              <div className="text-xs text-stone-400 dark:text-stone-500">
                {blackoutDay.percentDeviation > 0 ? '+' : ''}{blackoutDay.percentDeviation}%
              </div>
            )}
          </div>
        )}

        {/* Expand arrow */}
        <svg
          className={`w-5 h-5 text-stone-400 transition-transform ${showDetails ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>

      {/* Expanded details */}
      {showDetails && (
        <div className="px-4 py-3 border-t border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 space-y-3">
          {/* Notes */}
          {blackoutDay.notes && (
            <div>
              <div className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-1">Notes</div>
              <div className="text-sm text-stone-700 dark:text-stone-300">{blackoutDay.notes}</div>
            </div>
          )}

          {/* Detection method */}
          <div className="flex gap-6 text-sm">
            <div>
              <div className="text-xs font-medium text-stone-500 dark:text-stone-400">Detection</div>
              <div className="text-stone-700 dark:text-stone-300">
                {blackoutDay.detectionMethod === 'auto-zscore' ? 'Automatic (Z-Score)' :
                 blackoutDay.detectionMethod === 'auto-iqr' ? 'Automatic (IQR)' :
                 'Manual'}
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-stone-500 dark:text-stone-400">Created By</div>
              <div className="text-stone-700 dark:text-stone-300">
                {blackoutDay.createdBy === 'system' ? 'System' : blackoutDay.createdBy}
              </div>
            </div>
          </div>

          {/* Impact preview */}
          {impactPreview && (
            <div className="p-2.5 rounded-lg bg-stone-50 dark:bg-stone-800">
              <div className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-1">
                Forecast Impact (if toggled)
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-stone-600 dark:text-stone-400">{impactPreview.beforeAvg.toFixed(1)}</span>
                <span className="text-stone-400">→</span>
                <span className="font-medium text-stone-900 dark:text-stone-100">{impactPreview.afterAvg.toFixed(1)}</span>
                <span className={`
                  font-medium
                  ${impactPreview.change > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}
                `}>
                  ({impactPreview.change > 0 ? '+' : ''}{impactPreview.changePercent}%)
                </span>
                <span className="text-stone-400 dark:text-stone-500">units/day</span>
              </div>
            </div>
          )}

          {/* Action buttons */}
          {onActionChange && (
            <div className="flex gap-2 pt-2">
              <button
                onClick={(e) => { e.stopPropagation(); onActionChange(blackoutDay.date, 'exclude'); }}
                className={`
                  flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                  ${blackoutDay.action === 'exclude'
                    ? 'bg-red-500 text-white'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-red-100 dark:hover:bg-red-900/30'
                  }
                `}
              >
                Exclude
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); onActionChange(blackoutDay.date, 'include-as-is'); }}
                className={`
                  flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                  ${blackoutDay.action === 'include-as-is'
                    ? 'bg-green-500 text-white'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-green-100 dark:hover:bg-green-900/30'
                  }
                `}
              >
                Include
              </button>
              {onDelete && (
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete(blackoutDay.date); }}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  Delete
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/**
 * Blackout list with filtering
 */
export function BlackoutList({
  blackoutDays,
  onActionChange,
  onDelete,
  filterAction,
  maxItems
}: {
  blackoutDays: BlackoutDay[]
  onActionChange?: (date: string, newAction: BlackoutAction) => void
  onDelete?: (date: string) => void
  filterAction?: BlackoutAction
  maxItems?: number
}) {
  const filteredDays = React.useMemo(() => {
    let days = [...blackoutDays].sort((a, b) => b.date.localeCompare(a.date))

    if (filterAction) {
      days = days.filter(d => d.action === filterAction)
    }

    if (maxItems) {
      days = days.slice(0, maxItems)
    }

    return days
  }, [blackoutDays, filterAction, maxItems])

  if (filteredDays.length === 0) {
    return (
      <div className="text-center py-6 text-stone-500 dark:text-stone-400">
        No blackout days to display
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {filteredDays.map(day => (
        <BlackoutRow
          key={day.id}
          blackoutDay={day}
          onActionChange={onActionChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default BlackoutRow
