/**
 * Adjustment Row Component
 *
 * Display a single forecast adjustment with toggle and actions.
 */

import * as React from 'react'
import type { ForecastAdjustment } from '../../../../../product/sections/inventory-intelligence/types'
import { formatAdjustmentType, formatAdjustmentValue, formatAffectedMonths } from '../../utils/forecasting'

export interface AdjustmentRowProps {
  adjustment: ForecastAdjustment
  onToggle?: (id: string, isActive: boolean) => void
  onEdit?: (adjustment: ForecastAdjustment) => void
  onDelete?: (id: string) => void
  showImpact?: boolean
}

export function AdjustmentRow({
  adjustment,
  onToggle,
  onEdit,
  onDelete,
  showImpact = true
}: AdjustmentRowProps) {
  const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(start + 'T00:00:00')
    const endDate = new Date(end + 'T00:00:00')

    const formatOptions: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }

    if (startDate.getFullYear() !== endDate.getFullYear()) {
      return `${startDate.toLocaleDateString('en-US', { ...formatOptions, year: 'numeric' })} - ${endDate.toLocaleDateString('en-US', { ...formatOptions, year: 'numeric' })}`
    }

    return `${startDate.toLocaleDateString('en-US', formatOptions)} - ${endDate.toLocaleDateString('en-US', formatOptions)}`
  }

  // Icon based on type
  const typeIcon = () => {
    switch (adjustment.type) {
      case 'percentage':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="6" cy="6" r="2" />
            <circle cx="18" cy="18" r="2" />
            <line x1="6" y1="18" x2="18" y2="6" />
          </svg>
        )
      case 'absolute-daily':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        )
      case 'seasonal-override':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <line x1="10" y1="4" x2="10" y2="22" />
          </svg>
        )
      case 'cap':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="8" x2="19" y2="8" />
            <path d="M5 8L12 16L19 8" />
          </svg>
        )
      case 'floor':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="16" x2="19" y2="16" />
            <path d="M5 16L12 8L19 16" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div className={`
      border rounded-lg overflow-hidden transition-all
      ${adjustment.isActive
        ? 'border-lime-300 dark:border-lime-700 bg-lime-50/50 dark:bg-lime-900/10'
        : 'border-stone-200 dark:border-stone-700 bg-stone-50/50 dark:bg-stone-800/50 opacity-60'
      }
    `}>
      <div className="flex items-center gap-3 px-4 py-3">
        {/* Toggle switch */}
        {onToggle && (
          <button
            onClick={() => onToggle(adjustment.id, !adjustment.isActive)}
            className={`
              relative w-10 h-6 rounded-full transition-colors
              ${adjustment.isActive ? 'bg-lime-500' : 'bg-stone-300 dark:bg-stone-600'}
            `}
          >
            <span className={`
              absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform
              ${adjustment.isActive ? 'translate-x-4' : 'translate-x-0'}
            `} />
          </button>
        )}

        {/* Icon */}
        <span className="text-stone-500 dark:text-stone-400 flex-shrink-0">
          {typeIcon()}
        </span>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-stone-900 dark:text-stone-100">
              {formatAdjustmentValue(adjustment.type, adjustment.value)}
            </span>
            <span className="text-xs px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400">
              {formatAdjustmentType(adjustment.type)}
            </span>
            <span className="text-xs text-stone-400 dark:text-stone-500">
              P{adjustment.priority}
            </span>
          </div>
          <div className="text-sm text-stone-500 dark:text-stone-400 truncate">
            {adjustment.reason}
          </div>
          <div className="flex items-center gap-3 mt-1 text-xs text-stone-400 dark:text-stone-500">
            <span>{formatDateRange(adjustment.startDate, adjustment.endDate)}</span>
            {adjustment.type === 'seasonal-override' && adjustment.affectedMonths && (
              <span>• {formatAffectedMonths(adjustment.affectedMonths)}</span>
            )}
          </div>
        </div>

        {/* Impact */}
        {showImpact && adjustment.impactUnits !== undefined && (
          <div className="flex-shrink-0 text-right">
            <div className={`
              text-sm font-medium
              ${adjustment.impactUnits > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}
            `}>
              {adjustment.impactUnits > 0 ? '+' : ''}{adjustment.impactUnits} units
            </div>
            {adjustment.impactPercent !== undefined && (
              <div className="text-xs text-stone-400 dark:text-stone-500">
                {adjustment.impactPercent > 0 ? '+' : ''}{adjustment.impactPercent}%
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-1 flex-shrink-0">
          {onEdit && (
            <button
              onClick={() => onEdit(adjustment)}
              className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 dark:text-stone-400 transition-colors"
              title="Edit"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(adjustment.id)}
              className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-stone-500 dark:text-stone-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              title="Delete"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * List of adjustments with add button
 */
export function AdjustmentList({
  adjustments,
  onToggle,
  onEdit,
  onDelete,
  onAdd,
  emptyMessage = 'No adjustments'
}: {
  adjustments: ForecastAdjustment[]
  onToggle?: (id: string, isActive: boolean) => void
  onEdit?: (adjustment: ForecastAdjustment) => void
  onDelete?: (id: string) => void
  onAdd?: () => void
  emptyMessage?: string
}) {
  // Sort by priority
  const sortedAdjustments = React.useMemo(() =>
    [...adjustments].sort((a, b) => a.priority - b.priority),
    [adjustments]
  )

  const activeCount = adjustments.filter(a => a.isActive).length

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-medium text-stone-700 dark:text-stone-300">
            Adjustments
          </h3>
          {adjustments.length > 0 && (
            <span className="px-1.5 py-0.5 rounded text-xs bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400">
              {activeCount} active
            </span>
          )}
        </div>
        {onAdd && (
          <button
            onClick={onAdd}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-lime-500 hover:bg-lime-600 text-white transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add
          </button>
        )}
      </div>

      {/* List */}
      {sortedAdjustments.length > 0 ? (
        <div className="space-y-2">
          {sortedAdjustments.map(adjustment => (
            <AdjustmentRow
              key={adjustment.id}
              adjustment={adjustment}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-6 text-stone-500 dark:text-stone-400 text-sm">
          {emptyMessage}
        </div>
      )}

      {/* Order note */}
      {sortedAdjustments.length > 1 && (
        <p className="text-xs text-stone-500 dark:text-stone-400">
          Adjustments are applied in priority order (lowest first)
        </p>
      )}
    </div>
  )
}

/**
 * Compact adjustment chip for summary display
 */
export function AdjustmentChip({ adjustment }: { adjustment: ForecastAdjustment }) {
  return (
    <span className={`
      inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium
      ${adjustment.isActive
        ? 'bg-lime-100 dark:bg-lime-900/30 text-lime-700 dark:text-lime-300'
        : 'bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 line-through'
      }
    `}>
      {formatAdjustmentValue(adjustment.type, adjustment.value)}
    </span>
  )
}

export default AdjustmentRow
