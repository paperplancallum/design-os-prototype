/**
 * Adjustment Impact Preview Component
 *
 * Shows before/after comparison when adjustments are applied.
 */

import * as React from 'react'
import type { ForecastPoint } from '../../../../../product/sections/inventory-intelligence/types'
import type { AdjustmentImpact } from '../../utils/forecasting'

export interface AdjustmentImpactPreviewProps {
  beforePoints: ForecastPoint[]
  afterPoints: ForecastPoint[]
  impact: AdjustmentImpact
  height?: number
  showChart?: boolean
}

export function AdjustmentImpactPreview({
  beforePoints,
  afterPoints,
  impact,
  height = 120,
  showChart = true
}: AdjustmentImpactPreviewProps) {
  // Calculate daily averages
  const beforeAvg = beforePoints.length > 0
    ? beforePoints.reduce((sum, p) => sum + p.value, 0) / beforePoints.length
    : 0
  const afterAvg = afterPoints.length > 0
    ? afterPoints.reduce((sum, p) => sum + p.value, 0) / afterPoints.length
    : 0

  const isPositive = impact.impactUnits >= 0

  return (
    <div className="p-4 rounded-lg bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 space-y-3">
      {/* Summary stats */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-stone-500 dark:text-stone-400 mb-1">Daily Average</div>
          <div className="flex items-center gap-2">
            <span className="text-lg text-stone-500 dark:text-stone-400">
              {beforeAvg.toFixed(1)}
            </span>
            <svg className="w-4 h-4 text-stone-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
            <span className="text-lg font-semibold text-stone-900 dark:text-stone-100">
              {afterAvg.toFixed(1)}
            </span>
          </div>
        </div>

        <div className={`
          px-3 py-2 rounded-lg text-center
          ${isPositive
            ? 'bg-green-100 dark:bg-green-900/30'
            : 'bg-red-100 dark:bg-red-900/30'
          }
        `}>
          <div className={`
            text-xl font-bold
            ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}
          `}>
            {isPositive ? '+' : ''}{impact.impactPercent}%
          </div>
          <div className={`
            text-xs
            ${isPositive ? 'text-green-600/80 dark:text-green-400/80' : 'text-red-600/80 dark:text-red-400/80'}
          `}>
            {isPositive ? '+' : ''}{impact.impactUnits.toFixed(0)} units total
          </div>
        </div>
      </div>

      {/* Mini chart */}
      {showChart && beforePoints.length > 0 && afterPoints.length > 0 && (
        <MiniComparisonChart
          beforePoints={beforePoints}
          afterPoints={afterPoints}
          height={height}
        />
      )}

      {/* Period info */}
      <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
        <span>{impact.affectedDays} days affected</span>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-stone-400" />
            Before
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-lime-500" />
            After
          </span>
        </div>
      </div>
    </div>
  )
}

/**
 * Mini comparison chart showing before/after
 */
function MiniComparisonChart({
  beforePoints,
  afterPoints,
  height
}: {
  beforePoints: ForecastPoint[]
  afterPoints: ForecastPoint[]
  height: number
}) {
  const padding = { top: 8, right: 8, bottom: 8, left: 8 }
  const width = 300
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  // Calculate scales
  const allValues = [
    ...beforePoints.map(p => p.value),
    ...afterPoints.map(p => p.value)
  ]
  const maxValue = Math.max(...allValues) * 1.1
  const minValue = Math.min(...allValues) * 0.9

  const xScale = (index: number) => (index / (beforePoints.length - 1)) * chartWidth
  const yScale = (value: number) => chartHeight - ((value - minValue) / (maxValue - minValue)) * chartHeight

  // Generate paths
  const beforePath = beforePoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(p.value)}`)
    .join(' ')

  const afterPath = afterPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(p.value)}`)
    .join(' ')

  // Generate fill area between the two lines
  const fillPath = afterPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(p.value)}`)
    .join(' ') +
    ' ' +
    beforePoints
      .slice()
      .reverse()
      .map((p, i) => `L ${xScale(beforePoints.length - 1 - i)} ${yScale(p.value)}`)
      .join(' ') +
    ' Z'

  const isPositive = afterPoints.reduce((s, p) => s + p.value, 0) >= beforePoints.reduce((s, p) => s + p.value, 0)

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
      <g transform={`translate(${padding.left}, ${padding.top})`}>
        {/* Fill between lines */}
        <path
          d={fillPath}
          fill={isPositive ? 'rgba(132, 204, 22, 0.2)' : 'rgba(239, 68, 68, 0.2)'}
        />

        {/* Before line */}
        <path
          d={beforePath}
          fill="none"
          stroke="rgb(168, 162, 158)"
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />

        {/* After line */}
        <path
          d={afterPath}
          fill="none"
          stroke="rgb(132, 204, 22)"
          strokeWidth={2}
        />
      </g>
    </svg>
  )
}

/**
 * Compact impact badge for inline display
 */
export function ImpactBadge({
  impactPercent,
  impactUnits
}: {
  impactPercent: number
  impactUnits: number
}) {
  const isPositive = impactUnits >= 0

  return (
    <span className={`
      inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium
      ${isPositive
        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
        : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
      }
    `}>
      {isPositive ? '+' : ''}{impactPercent}%
      <span className="opacity-70">
        ({isPositive ? '+' : ''}{impactUnits.toFixed(0)})
      </span>
    </span>
  )
}

/**
 * Full impact summary card
 */
export function ImpactSummaryCard({
  impact,
  beforeAvg,
  afterAvg
}: {
  impact: AdjustmentImpact
  beforeAvg: number
  afterAvg: number
}) {
  const isPositive = impact.impactUnits >= 0

  return (
    <div className="grid grid-cols-3 gap-4 p-4 rounded-lg bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
      {/* Before */}
      <div className="text-center">
        <div className="text-xs text-stone-500 dark:text-stone-400 mb-1">Before</div>
        <div className="text-xl font-semibold text-stone-600 dark:text-stone-400">
          {beforeAvg.toFixed(1)}
        </div>
        <div className="text-xs text-stone-400 dark:text-stone-500">units/day</div>
      </div>

      {/* Arrow */}
      <div className="flex items-center justify-center">
        <svg className={`w-6 h-6 ${isPositive ? 'text-green-500' : 'text-red-500'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </div>

      {/* After */}
      <div className="text-center">
        <div className="text-xs text-stone-500 dark:text-stone-400 mb-1">After</div>
        <div className="text-xl font-semibold text-stone-900 dark:text-stone-100">
          {afterAvg.toFixed(1)}
        </div>
        <div className="text-xs text-stone-400 dark:text-stone-500">units/day</div>
      </div>

      {/* Impact row */}
      <div className="col-span-3 pt-3 border-t border-stone-200 dark:border-stone-700 text-center">
        <span className={`
          inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-medium
          ${isPositive
            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
            : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
          }
        `}>
          <span className="text-lg">{isPositive ? '+' : ''}{impact.impactPercent}%</span>
          <span className="text-sm opacity-80">
            ({isPositive ? '+' : ''}{impact.impactUnits.toFixed(0)} units over {impact.affectedDays} days)
          </span>
        </span>
      </div>
    </div>
  )
}

export default AdjustmentImpactPreview
