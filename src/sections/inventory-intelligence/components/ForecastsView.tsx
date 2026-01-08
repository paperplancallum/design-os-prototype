'use client'

import { useState } from 'react'
import { Plus, Edit2, Trash2, Search, BarChart3 } from 'lucide-react'
import type {
  ForecastsViewProps,
  ConfidenceLevel,
  SalesForecast,
  SalesHistoryEntry,
  BlackoutDay,
  ForecastModelConfig,
  ForecastResult,
  ForecastAdjustment,
  ForecastHorizonOption,
  AnomalyDetectionSettings
} from '@/../product/sections/inventory-intelligence/types'
import { ForecastingWorkbench } from './forecasting'

const confidenceStyles: Record<ConfidenceLevel, string> = {
  high: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  low: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400',
}

// Extended props for workbench integration
export interface ForecastsViewExtendedProps extends ForecastsViewProps {
  // Workbench data (optional for backward compatibility)
  salesHistory?: SalesHistoryEntry[]
  blackoutDays?: BlackoutDay[]
  forecastModels?: ForecastModelConfig[]
  forecastResults?: ForecastResult[]
  forecastAdjustments?: ForecastAdjustment[]
  horizonOptions?: ForecastHorizonOption[]
  detectionSettings?: AnomalyDetectionSettings
  onBlackoutChange?: (blackoutDays: BlackoutDay[]) => void
  onAdjustmentChange?: (adjustments: ForecastAdjustment[]) => void
  onForecastApply?: (result: ForecastResult) => void
}

export function ForecastsView({
  forecasts,
  products: _products,
  locations: _locations,
  forecastSources,
  onUpdate,
  onCreate,
  onDelete,
  // Workbench props
  salesHistory = [],
  blackoutDays = [],
  forecastModels = [],
  forecastResults = [],
  forecastAdjustments = [],
  horizonOptions = [
    { horizon: 'short', days: 30, label: '30 Days' },
    { horizon: 'medium', days: 90, label: '90 Days' },
    { horizon: 'long', days: 180, label: '6 Months' },
    { horizon: 'extra-long', days: 365, label: '12 Months' }
  ],
  detectionSettings,
  onBlackoutChange,
  onAdjustmentChange,
  onForecastApply
}: ForecastsViewExtendedProps) {
  // Suppress unused variable warnings - these are passed for consistency but denormalized data is used
  void _products
  void _locations

  const [searchQuery, setSearchQuery] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState<number>(0)
  const [workbenchForecast, setWorkbenchForecast] = useState<SalesForecast | null>(null)

  const filteredForecasts = forecasts.filter((f) => {
    const query = searchQuery.toLowerCase()
    return (
      f.sku.toLowerCase().includes(query) ||
      f.productName.toLowerCase().includes(query) ||
      f.locationName.toLowerCase().includes(query)
    )
  })

  const handleStartEdit = (id: string, currentValue: number) => {
    setEditingId(id)
    setEditValue(currentValue)
  }

  const handleSaveEdit = (id: string) => {
    onUpdate?.(id, { dailyRate: editValue })
    setEditingId(null)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
  }

  const handleOpenWorkbench = (forecast: SalesForecast) => {
    setWorkbenchForecast(forecast)
  }

  const handleCloseWorkbench = () => {
    setWorkbenchForecast(null)
  }

  // If workbench is open, show it instead of the list
  if (workbenchForecast) {
    // Filter data for the selected product/location
    const productSalesHistory = salesHistory.filter(
      sh => sh.productId === workbenchForecast.productId &&
            sh.locationId === workbenchForecast.locationId
    )
    const productBlackoutDays = blackoutDays.filter(
      bd => bd.productId === workbenchForecast.productId &&
            bd.locationId === workbenchForecast.locationId
    )
    const productAdjustments = forecastAdjustments.filter(
      adj => adj.productId === workbenchForecast.productId &&
             adj.locationId === workbenchForecast.locationId
    )
    const productResults = forecastResults.filter(
      fr => fr.productId === workbenchForecast.productId &&
            fr.locationId === workbenchForecast.locationId
    )

    return (
      <ForecastingWorkbench
        productId={workbenchForecast.productId}
        productName={workbenchForecast.productName}
        sku={workbenchForecast.sku}
        locationId={workbenchForecast.locationId}
        locationName={workbenchForecast.locationName}
        salesHistory={productSalesHistory}
        blackoutDays={productBlackoutDays}
        modelConfigs={forecastModels}
        forecastResults={productResults}
        adjustments={productAdjustments}
        horizonOptions={horizonOptions}
        detectionSettings={detectionSettings || {
          method: 'z-score',
          zScoreThreshold: 2.5,
          dipThreshold: -2.5,
          spikeThreshold: 2.5,
          minHistoryDays: 14,
          autoExcludeDips: true,
          autoExcludeStockouts: true,
          flagSpikesForReview: true
        }}
        onBlackoutChange={onBlackoutChange}
        onAdjustmentChange={onAdjustmentChange}
        onForecastApply={onForecastApply}
        onBack={handleCloseWorkbench}
      />
    )
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-medium text-slate-900 dark:text-white">Sales Forecasts</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Expected daily sales rates used to calculate replenishment needs
          </p>
        </div>
        <button
          onClick={onCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          Add Forecast
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by SKU, product, or location..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-4 text-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
        />
      </div>

      {/* Forecasts Table */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden dark:border-slate-700 dark:bg-slate-800">
        {filteredForecasts.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-slate-500 dark:text-slate-400">
              {forecasts.length === 0
                ? 'No forecasts configured yet.'
                : 'No forecasts match your search.'}
            </p>
            {forecasts.length === 0 && (
              <button
                onClick={onCreate}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
              >
                <Plus className="h-4 w-4" />
                Add Your First Forecast
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50">
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Product
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Daily Rate
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Weekly
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Source
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Confidence
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Seasonal
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredForecasts.map((forecast) => (
                  <tr key={forecast.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white text-sm">
                          {forecast.productName}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          {forecast.sku}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
                      {forecast.locationName}
                    </td>
                    <td className="px-4 py-3">
                      {editingId === forecast.id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            value={editValue}
                            onChange={(e) => setEditValue(parseInt(e.target.value) || 0)}
                            className="w-20 rounded border border-slate-300 px-2 py-1 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleSaveEdit(forecast.id)
                              if (e.key === 'Escape') handleCancelEdit()
                            }}
                          />
                          <button
                            onClick={() => handleSaveEdit(forecast.id)}
                            className="text-xs text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                          >
                            Save
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleStartEdit(forecast.id, forecast.dailyRate)}
                          className="text-sm font-medium text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                          {forecast.dailyRate} units/day
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
                      {forecast.weeklyRate} units
                    </td>
                    <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400 capitalize">
                      {forecastSources.find((s) => s.id === forecast.source)?.label || forecast.source}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize ${
                          confidenceStyles[forecast.confidence]
                        }`}
                      >
                        {forecast.confidence}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {forecast.seasonalMultipliers.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {forecast.seasonalMultipliers.map((sm) => (
                            <span
                              key={sm.month}
                              className="inline-flex items-center rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600 dark:bg-slate-700 dark:text-slate-400"
                            >
                              M{sm.month}: {sm.multiplier}x
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleOpenWorkbench(forecast)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-900/30 dark:hover:text-indigo-400"
                          title="Open Forecast Builder"
                        >
                          <BarChart3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleStartEdit(forecast.id, forecast.dailyRate)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300"
                          title="Quick Edit"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => onDelete?.(forecast.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30 dark:hover:text-red-400"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
