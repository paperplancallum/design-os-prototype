/**
 * Sales History Chart Component
 *
 * Interactive SVG line chart showing historical sales data
 * with blackout day highlighting and tooltips.
 */

import * as React from 'react'
import type { SalesHistoryEntry, BlackoutDay } from '../../../../../product/sections/inventory-intelligence/types'

export interface SalesHistoryChartProps {
  salesHistory: SalesHistoryEntry[]
  blackoutDays: BlackoutDay[]
  height?: number
  onDayClick?: (date: string) => void
  highlightedDate?: string | null
}

interface DataPoint {
  date: string
  value: number
  isBlackout: boolean
  blackoutAction?: 'exclude' | 'flag-for-review' | 'include-as-is'
  blackoutReason?: string
}

export function SalesHistoryChart({
  salesHistory,
  blackoutDays,
  height = 200,
  onDayClick,
  highlightedDate
}: SalesHistoryChartProps) {
  const [hoveredPoint, setHoveredPoint] = React.useState<DataPoint | null>(null)
  const [tooltipPosition, setTooltipPosition] = React.useState({ x: 0, y: 0 })
  const svgRef = React.useRef<SVGSVGElement>(null)

  // Create a map of blackout days for quick lookup
  const blackoutMap = React.useMemo(() => {
    return new Map(blackoutDays.map(bd => [bd.date, bd]))
  }, [blackoutDays])

  // Transform sales history into data points
  const dataPoints: DataPoint[] = React.useMemo(() => {
    return salesHistory
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date))
      .map(entry => {
        const blackout = blackoutMap.get(entry.date)
        return {
          date: entry.date,
          value: entry.unitsSold,
          isBlackout: !!blackout,
          blackoutAction: blackout?.action,
          blackoutReason: blackout?.reason
        }
      })
  }, [salesHistory, blackoutMap])

  // Calculate chart dimensions
  const padding = { top: 20, right: 20, bottom: 30, left: 50 }
  const width = 800
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  // Calculate scales
  const maxValue = Math.max(...dataPoints.map(d => d.value), 1)
  const minValue = 0

  const xScale = (index: number) => (index / (dataPoints.length - 1)) * chartWidth
  const yScale = (value: number) => chartHeight - ((value - minValue) / (maxValue - minValue)) * chartHeight

  // Generate path for line
  const linePath = dataPoints
    .map((point, i) => {
      const x = xScale(i)
      const y = yScale(point.value)
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')

  // Generate area path for gradient fill
  const areaPath = linePath + ` L ${chartWidth} ${chartHeight} L 0 ${chartHeight} Z`

  // Format date for display
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  // Handle mouse move for tooltip
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return

    const rect = svgRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - padding.left
    const y = e.clientY - rect.top

    // Find closest point
    const index = Math.round((x / chartWidth) * (dataPoints.length - 1))
    if (index >= 0 && index < dataPoints.length) {
      setHoveredPoint(dataPoints[index])
      setTooltipPosition({ x: e.clientX - rect.left, y })
    }
  }

  const handleMouseLeave = () => {
    setHoveredPoint(null)
  }

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current || !onDayClick) return

    const rect = svgRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - padding.left

    const index = Math.round((x / chartWidth) * (dataPoints.length - 1))
    if (index >= 0 && index < dataPoints.length) {
      onDayClick(dataPoints[index].date)
    }
  }

  // Generate Y-axis ticks
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(ratio => Math.round(minValue + ratio * (maxValue - minValue)))

  // Generate X-axis ticks (show every ~10 days)
  const xTickInterval = Math.max(1, Math.floor(dataPoints.length / 8))
  const xTicks = dataPoints.filter((_, i) => i % xTickInterval === 0 || i === dataPoints.length - 1)

  return (
    <div className="relative w-full">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={{ cursor: onDayClick ? 'pointer' : 'default' }}
      >
        <defs>
          <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(132, 204, 22)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="rgb(132, 204, 22)" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        <g transform={`translate(${padding.left}, ${padding.top})`}>
          {/* Grid lines */}
          {yTicks.map((tick, i) => (
            <line
              key={`grid-${i}`}
              x1={0}
              y1={yScale(tick)}
              x2={chartWidth}
              y2={yScale(tick)}
              stroke="currentColor"
              strokeOpacity={0.1}
              strokeDasharray="4 4"
            />
          ))}

          {/* Area fill */}
          <path
            d={areaPath}
            fill="url(#areaGradient)"
          />

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke="rgb(132, 204, 22)"
            strokeWidth={2}
          />

          {/* Blackout day markers */}
          {dataPoints.map((point, i) => {
            if (!point.isBlackout) return null

            const x = xScale(i)
            const y = yScale(point.value)

            const markerColor = point.blackoutAction === 'exclude'
              ? 'rgb(239, 68, 68)' // red
              : point.blackoutAction === 'flag-for-review'
                ? 'rgb(249, 115, 22)' // orange
                : 'rgb(34, 197, 94)' // green

            return (
              <g key={`blackout-${point.date}`}>
                {/* Vertical line */}
                <line
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={chartHeight}
                  stroke={markerColor}
                  strokeOpacity={0.2}
                  strokeWidth={2}
                />
                {/* Point marker */}
                <circle
                  cx={x}
                  cy={y}
                  r={6}
                  fill={markerColor}
                  stroke="white"
                  strokeWidth={2}
                />
              </g>
            )
          })}

          {/* Highlighted date marker */}
          {highlightedDate && (() => {
            const index = dataPoints.findIndex(p => p.date === highlightedDate)
            if (index < 0) return null
            const x = xScale(index)
            return (
              <line
                x1={x}
                y1={0}
                x2={x}
                y2={chartHeight}
                stroke="rgb(132, 204, 22)"
                strokeWidth={2}
                strokeDasharray="4 4"
              />
            )
          })()}

          {/* Hover point */}
          {hoveredPoint && (() => {
            const index = dataPoints.findIndex(p => p.date === hoveredPoint.date)
            if (index < 0) return null
            return (
              <circle
                cx={xScale(index)}
                cy={yScale(hoveredPoint.value)}
                r={5}
                fill="rgb(132, 204, 22)"
                stroke="white"
                strokeWidth={2}
              />
            )
          })()}

          {/* Y-axis */}
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={chartHeight}
            stroke="currentColor"
            strokeOpacity={0.2}
          />

          {/* Y-axis labels */}
          {yTicks.map((tick, i) => (
            <text
              key={`y-label-${i}`}
              x={-8}
              y={yScale(tick)}
              textAnchor="end"
              dominantBaseline="middle"
              className="text-xs fill-stone-500 dark:fill-stone-400"
            >
              {tick}
            </text>
          ))}

          {/* X-axis */}
          <line
            x1={0}
            y1={chartHeight}
            x2={chartWidth}
            y2={chartHeight}
            stroke="currentColor"
            strokeOpacity={0.2}
          />

          {/* X-axis labels */}
          {xTicks.map((point) => {
            const index = dataPoints.indexOf(point)
            return (
              <text
                key={`x-label-${point.date}`}
                x={xScale(index)}
                y={chartHeight + 16}
                textAnchor="middle"
                className="text-xs fill-stone-500 dark:fill-stone-400"
              >
                {formatDate(point.date)}
              </text>
            )
          })}
        </g>
      </svg>

      {/* Tooltip */}
      {hoveredPoint && (
        <div
          className="absolute pointer-events-none z-10 px-3 py-2 rounded-lg shadow-lg bg-stone-800 dark:bg-stone-900 text-white text-sm"
          style={{
            left: tooltipPosition.x + 10,
            top: tooltipPosition.y - 10,
            transform: 'translateY(-100%)'
          }}
        >
          <div className="font-medium">{formatDate(hoveredPoint.date)}</div>
          <div className="text-stone-300">{hoveredPoint.value} units</div>
          {hoveredPoint.isBlackout && (
            <div className={`text-xs mt-1 ${
              hoveredPoint.blackoutAction === 'exclude' ? 'text-red-400' :
              hoveredPoint.blackoutAction === 'flag-for-review' ? 'text-orange-400' :
              'text-green-400'
            }`}>
              {hoveredPoint.blackoutAction === 'exclude' ? 'Excluded' :
               hoveredPoint.blackoutAction === 'flag-for-review' ? 'Flagged for review' :
               'Included'}
              {hoveredPoint.blackoutReason && ` (${hoveredPoint.blackoutReason})`}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default SalesHistoryChart
