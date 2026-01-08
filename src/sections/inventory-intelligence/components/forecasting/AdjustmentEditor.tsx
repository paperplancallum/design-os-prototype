/**
 * Adjustment Editor Component
 *
 * Form for creating and editing forecast adjustments.
 */

import * as React from 'react'
import type { ForecastAdjustment, AdjustmentType } from '../../../../../product/sections/inventory-intelligence/types'
import {
  formatAdjustmentType,
  validateAdjustment,
  getMonthName
} from '../../utils/forecasting'

export interface AdjustmentEditorProps {
  adjustment?: Partial<ForecastAdjustment>
  onSave: (adjustment: Omit<ForecastAdjustment, 'id' | 'createdAt'>) => void
  onCancel: () => void
  productId: string
  locationId: string
  forecastId?: string
}

const ADJUSTMENT_TYPES: AdjustmentType[] = [
  'percentage',
  'absolute-daily',
  'seasonal-override',
  'cap',
  'floor'
]

const TYPE_DESCRIPTIONS: Record<AdjustmentType, string> = {
  'percentage': 'Multiply forecast by a percentage (e.g., +20% for holiday boost)',
  'absolute-daily': 'Add or subtract a fixed number of units per day',
  'seasonal-override': 'Apply a multiplier for specific months',
  'cap': 'Set a maximum daily forecast limit',
  'floor': 'Set a minimum daily forecast limit'
}

const MONTHS = [
  { value: 1, label: 'January' },
  { value: 2, label: 'February' },
  { value: 3, label: 'March' },
  { value: 4, label: 'April' },
  { value: 5, label: 'May' },
  { value: 6, label: 'June' },
  { value: 7, label: 'July' },
  { value: 8, label: 'August' },
  { value: 9, label: 'September' },
  { value: 10, label: 'October' },
  { value: 11, label: 'November' },
  { value: 12, label: 'December' }
]

export function AdjustmentEditor({
  adjustment: initialAdjustment,
  onSave,
  onCancel,
  productId,
  locationId,
  forecastId
}: AdjustmentEditorProps) {
  const isEditing = !!initialAdjustment?.id

  const [type, setType] = React.useState<AdjustmentType>(
    initialAdjustment?.type || 'percentage'
  )
  const [value, setValue] = React.useState<string>(
    initialAdjustment?.value?.toString() || ''
  )
  const [startDate, setStartDate] = React.useState(
    initialAdjustment?.startDate || new Date().toISOString().split('T')[0]
  )
  const [endDate, setEndDate] = React.useState(
    initialAdjustment?.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  )
  const [affectedMonths, setAffectedMonths] = React.useState<number[]>(
    initialAdjustment?.affectedMonths || []
  )
  const [reason, setReason] = React.useState(initialAdjustment?.reason || '')
  const [priority, setPriority] = React.useState(initialAdjustment?.priority || 10)
  const [errors, setErrors] = React.useState<string[]>([])

  // Validate on change
  React.useEffect(() => {
    const validation = validateAdjustment({
      type,
      value: parseFloat(value) || undefined,
      startDate,
      endDate,
      affectedMonths: type === 'seasonal-override' ? affectedMonths : undefined,
      reason
    })
    setErrors(validation.errors)
  }, [type, value, startDate, endDate, affectedMonths, reason])

  const handleMonthToggle = (month: number) => {
    setAffectedMonths(prev =>
      prev.includes(month)
        ? prev.filter(m => m !== month)
        : [...prev, month].sort((a, b) => a - b)
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const validation = validateAdjustment({
      type,
      value: parseFloat(value),
      startDate,
      endDate,
      affectedMonths: type === 'seasonal-override' ? affectedMonths : undefined,
      reason
    })

    if (!validation.valid) {
      setErrors(validation.errors)
      return
    }

    onSave({
      forecastId: forecastId || '',
      productId,
      sku: '',
      productName: '',
      locationId,
      locationName: '',
      type,
      value: parseFloat(value),
      startDate,
      endDate,
      affectedMonths: type === 'seasonal-override' ? affectedMonths : undefined,
      priority,
      reason,
      isActive: true,
      createdBy: 'user'
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Type selector */}
      <div>
        <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">
          Adjustment Type
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {ADJUSTMENT_TYPES.map(t => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`
                p-3 rounded-lg border text-left transition-all
                ${type === t
                  ? 'border-lime-500 bg-lime-50 dark:bg-lime-900/20'
                  : 'border-stone-200 dark:border-stone-700 hover:border-stone-300 dark:hover:border-stone-600'
                }
              `}
            >
              <div className="font-medium text-sm text-stone-900 dark:text-stone-100">
                {formatAdjustmentType(t)}
              </div>
              <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                {TYPE_DESCRIPTIONS[t]}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Value input */}
      <div>
        <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
          {type === 'percentage' ? 'Percentage Change' :
           type === 'absolute-daily' ? 'Units per Day' :
           type === 'seasonal-override' ? 'Multiplier (% of baseline)' :
           type === 'cap' ? 'Maximum Units per Day' :
           'Minimum Units per Day'}
        </label>
        <div className="relative">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={type === 'percentage' ? 'e.g., 20 for +20%' :
                        type === 'absolute-daily' ? 'e.g., 50' :
                        type === 'seasonal-override' ? 'e.g., 120 for 120%' :
                        'e.g., 100'}
            className={`
              w-full px-3 py-2 rounded-lg border bg-white dark:bg-stone-800
              text-stone-900 dark:text-stone-100 placeholder-stone-400
              focus:outline-none focus:ring-2 focus:ring-lime-500/50 focus:border-lime-500
              ${type === 'percentage' || type === 'absolute-daily' ? 'pl-8' : ''}
              border-stone-200 dark:border-stone-700
            `}
          />
          {(type === 'percentage' || type === 'absolute-daily') && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400">
              {type === 'percentage' ? '%' : '±'}
            </span>
          )}
        </div>
        {type === 'percentage' && (
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Use negative values for decreases (e.g., -20 for -20%)
          </p>
        )}
      </div>

      {/* Date range */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
            Start Date
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-lime-500/50 focus:border-lime-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
            End Date
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-lime-500/50 focus:border-lime-500"
          />
        </div>
      </div>

      {/* Month selector for seasonal override */}
      {type === 'seasonal-override' && (
        <div>
          <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">
            Affected Months
          </label>
          <div className="flex flex-wrap gap-2">
            {MONTHS.map(month => (
              <button
                key={month.value}
                type="button"
                onClick={() => handleMonthToggle(month.value)}
                className={`
                  px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                  ${affectedMonths.includes(month.value)
                    ? 'bg-lime-500 text-white'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-700'
                  }
                `}
              >
                {month.label.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Reason */}
      <div>
        <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
          Reason <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g., Holiday season boost, Prime Day preparation"
          className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-lime-500/50 focus:border-lime-500"
        />
      </div>

      {/* Priority */}
      <div>
        <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1.5">
          Priority (lower = applied first)
        </label>
        <input
          type="number"
          value={priority}
          onChange={(e) => setPriority(parseInt(e.target.value) || 10)}
          min={1}
          max={100}
          className="w-24 px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-lime-500/50 focus:border-lime-500"
        />
      </div>

      {/* Errors */}
      {errors.length > 0 && (
        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
            {errors.map((error, i) => (
              <li key={i} className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                {error}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={errors.length > 0}
          className={`
            flex-1 px-4 py-2 rounded-lg font-medium transition-colors
            ${errors.length > 0
              ? 'bg-stone-100 dark:bg-stone-800 text-stone-400 cursor-not-allowed'
              : 'bg-lime-500 hover:bg-lime-600 text-white'
            }
          `}
        >
          {isEditing ? 'Save Changes' : 'Add Adjustment'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg font-medium bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default AdjustmentEditor
