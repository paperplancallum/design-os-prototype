/**
 * Forecast Comparison Chart Component
 *
 * SVG chart showing multiple forecast models overlaid,
 * with historical data and confidence intervals.
 */

import * as React from 'react'
import type {
  SalesHistoryEntry,
  ForecastResult,
  ForecastModelType
} from '../../../../../product/sections/inventory-intelligence/types'

export interface ForecastComparisonChartProps {
  salesHistory: SalesHistoryEntry[]
  forecastResults: ForecastResult[]
  selectedModels: ForecastModelType[]
  height?: number
  showConfidenceInterval?: boolean
}

interface ChartLine {
  modelType: ForecastModelType
  modelName: string
  color: string
  dashPattern?: string
  points: Array<{ date: string; value: number; lower: number; upper: number }>
  isRecommended?: boolean
}

const MODEL_COLORS: Record<ForecastModelType, { stroke: string; fill: string }> = {
  'simple-moving-average': { stroke: 'rgb(59, 130, 246)', fill: 'rgba(59, 130, 246, 0.1)' },
  'exponential-smoothing': { stroke: 'rgb(168, 85, 247)', fill: 'rgba(168, 85, 247, 0.1)' },
  'seasonal-naive': { stroke: 'rgb(236, 72, 153)', fill: 'rgba(236, 72, 153, 0.1)' },
  'holt-winters': { stroke: 'rgb(34, 197, 94)', fill: 'rgba(34, 197, 94, 0.1)' }
}

const MODEL_DASH_PATTERNS: Record<ForecastModelType, string> = {
  'simple-moving-average': '8 4',
  'exponential-smoothing': '4 4',
  'seasonal-naive': '12 4 4 4',
  'holt-winters': ''
}

export function ForecastComparisonChart({
  salesHistory,
  forecastResults,
  selectedModels,
  height = 280,
  showConfidenceInterval = true
}: ForecastComparisonChartProps) {
  const [hoveredModel, setHoveredModel] = React.useState<ForecastModelType | null>(null)

  // Sort history by date
  const sortedHistory = React.useMemo(() =>
    [...salesHistory].sort((a, b) => a.date.localeCompare(b.date)),
    [salesHistory]
  )

  // Filter forecast results to selected models
  const filteredForecasts = React.useMemo(() =>
    forecastResults.filter(fr => selectedModels.includes(fr.modelType)),
    [forecastResults, selectedModels]
  )

  // Build chart lines for each model
  const chartLines: ChartLine[] = React.useMemo(() =>
    filteredForecasts.map(fr => ({
      modelType: fr.modelType,
      modelName: fr.modelName,
      color: MODEL_COLORS[fr.modelType].stroke,
      dashPattern: MODEL_DASH_PATTERNS[fr.modelType],
      points: fr.points.map(p => ({
        date: p.date,
        value: p.value,
        lower: p.lowerBound,
        upper: p.upperBound
      })),
      isRecommended: fr.isRecommended
    })),
    [filteredForecasts]
  )

  // Calculate dimensions
  const padding = { top: 20, right: 20, bottom: 30, left: 50 }
  const width = 800
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  // Get all dates (history + forecast)
  const forecastDates = chartLines.length > 0 ? chartLines[0].points.map(p => p.date) : []
  const historyDates = sortedHistory.map(h => h.date)
  const allDates = [...new Set([...historyDates, ...forecastDates])].sort()

  // Calculate value range
  const historyValues = sortedHistory.map(h => h.unitsSold)
  const forecastValues = chartLines.flatMap(cl => cl.points.flatMap(p => [p.value, p.lower, p.upper]))
  const allValues = [...historyValues, ...forecastValues].filter(v => v != null)
  const maxValue = Math.max(...allValues, 1) * 1.1
  const minValue = 0

  // Scale functions
  const xScale = (date: string) => {
    const index = allDates.indexOf(date)
    return (index / (allDates.length - 1)) * chartWidth
  }
  const yScale = (value: number) =>
    chartHeight - ((value - minValue) / (maxValue - minValue)) * chartHeight

  // Historical data path
  const historyPath = sortedHistory
    .map((h, i) => {
      const x = xScale(h.date)
      const y = yScale(h.unitsSold)
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')

  // Historical area path
  const historyAreaPath = sortedHistory.length > 0
    ? historyPath +
      ` L ${xScale(sortedHistory[sortedHistory.length - 1].date)} ${chartHeight}` +
      ` L ${xScale(sortedHistory[0].date)} ${chartHeight} Z`
    : ''

  // Generate forecast paths for each model
  const generateForecastPath = (points: ChartLine['points']) => {
    if (points.length === 0) return ''
    return points
      .map((p, i) => {
        const x = xScale(p.date)
        const y = yScale(p.value)
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
      })
      .join(' ')
  }

  // Generate confidence interval area
  const generateConfidenceArea = (points: ChartLine['points']) => {
    if (points.length === 0) return ''
    const upperPath = points
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(p.date)} ${yScale(p.upper)}`)
      .join(' ')
    const lowerPath = points
      .slice()
      .reverse()
      .map((p, i) => `${i === 0 ? 'L' : 'L'} ${xScale(p.date)} ${yScale(p.lower)}`)
      .join(' ')
    return upperPath + ' ' + lowerPath + ' Z'
  }

  // Y-axis ticks
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(ratio => Math.round(minValue + ratio * (maxValue - minValue)))

  // X-axis ticks
  const xTickInterval = Math.max(1, Math.floor(allDates.length / 8))
  const xTicks = allDates.filter((_, i) => i % xTickInterval === 0 || i === allDates.length - 1)

  // Find the dividing line between history and forecast
  const lastHistoryDate = sortedHistory.length > 0 ? sortedHistory[sortedHistory.length - 1].date : null

  // Format date
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="relative w-full">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-3 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-stone-600 dark:bg-stone-400" />
          <span className="text-stone-600 dark:text-stone-400">Actual</span>
        </div>
        {chartLines.map(line => (
          <div
            key={line.modelType}
            className={`flex items-center gap-2 cursor-pointer transition-opacity ${
              hoveredModel && hoveredModel !== line.modelType ? 'opacity-40' : ''
            }`}
            onMouseEnter={() => setHoveredModel(line.modelType)}
            onMouseLeave={() => setHoveredModel(null)}
          >
            <div
              className="w-4 h-0.5"
              style={{
                backgroundColor: line.color,
                borderStyle: line.dashPattern ? 'dashed' : 'solid'
              }}
            />
            <span style={{ color: line.color }}>
              {line.modelName}
              {line.isRecommended && ' ★'}
            </span>
          </div>
        ))}
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        <defs>
          <linearGradient id="historyGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(120, 113, 108)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="rgb(120, 113, 108)" stopOpacity="0.02" />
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

          {/* History/forecast divider */}
          {lastHistoryDate && (
            <g>
              <line
                x1={xScale(lastHistoryDate)}
                y1={0}
                x2={xScale(lastHistoryDate)}
                y2={chartHeight}
                stroke="currentColor"
                strokeOpacity={0.3}
                strokeDasharray="8 4"
              />
              <text
                x={xScale(lastHistoryDate) - 4}
                y={8}
                textAnchor="end"
                className="text-[10px] fill-stone-400 dark:fill-stone-500"
              >
                History
              </text>
              <text
                x={xScale(lastHistoryDate) + 4}
                y={8}
                textAnchor="start"
                className="text-[10px] fill-stone-400 dark:fill-stone-500"
              >
                Forecast
              </text>
            </g>
          )}

          {/* Historical area fill */}
          {historyAreaPath && (
            <path
              d={historyAreaPath}
              fill="url(#historyGradient)"
            />
          )}

          {/* Historical line */}
          {historyPath && (
            <path
              d={historyPath}
              fill="none"
              stroke="rgb(120, 113, 108)"
              strokeWidth={2}
            />
          )}

          {/* Confidence intervals for forecasts */}
          {showConfidenceInterval && chartLines.map(line => {
            const areaPath = generateConfidenceArea(line.points)
            if (!areaPath) return null
            const opacity = hoveredModel && hoveredModel !== line.modelType ? 0.05 : 0.15
            return (
              <path
                key={`ci-${line.modelType}`}
                d={areaPath}
                fill={MODEL_COLORS[line.modelType].fill}
                opacity={opacity}
              />
            )
          })}

          {/* Forecast lines */}
          {chartLines.map(line => {
            const path = generateForecastPath(line.points)
            if (!path) return null
            const opacity = hoveredModel && hoveredModel !== line.modelType ? 0.3 : 1
            const strokeWidth = line.isRecommended ? 3 : 2
            return (
              <path
                key={`line-${line.modelType}`}
                d={path}
                fill="none"
                stroke={line.color}
                strokeWidth={strokeWidth}
                strokeDasharray={line.dashPattern}
                opacity={opacity}
                onMouseEnter={() => setHoveredModel(line.modelType)}
                onMouseLeave={() => setHoveredModel(null)}
                style={{ cursor: 'pointer' }}
              />
            )
          })}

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
          {xTicks.map((date) => (
            <text
              key={`x-label-${date}`}
              x={xScale(date)}
              y={chartHeight + 16}
              textAnchor="middle"
              className="text-xs fill-stone-500 dark:fill-stone-400"
            >
              {formatDate(date)}
            </text>
          ))}
        </g>
      </svg>
    </div>
  )
}

export default ForecastComparisonChart
