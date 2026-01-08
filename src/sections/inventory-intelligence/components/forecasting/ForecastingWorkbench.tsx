/**
 * Forecasting Workbench Component
 *
 * Main container for the sales forecasting feature.
 * Combines all forecasting components into a cohesive workflow.
 */

import * as React from 'react'
import type {
  SalesHistoryEntry,
  BlackoutDay,
  ForecastModelConfig,
  ForecastResult,
  ForecastAdjustment,
  ForecastHorizon,
  ForecastHorizonOption,
  ForecastModelType,
  AnomalyDetectionSettings,
  BlackoutAction
} from '../../../../../product/sections/inventory-intelligence/types'

import { SalesHistoryChart } from './SalesHistoryChart'
import { ForecastComparisonChart } from './ForecastComparisonChart'
import { ModelSelector } from './ModelSelector'
import { AccuracyMetricsCard } from './AccuracyMetricsCard'
import { TimeHorizonSelector } from './TimeHorizonSelector'
import { BlackoutCalendar } from './BlackoutCalendar'
import { BlackoutList } from './BlackoutRow'
import { AnomalyDetectionPanel, AnomalySummary } from './AnomalyDetectionPanel'
import { AdjustmentEditor } from './AdjustmentEditor'
import { AdjustmentList } from './AdjustmentRow'
import { AdjustmentImpactPreview } from './AdjustmentImpactPreview'

import {
  generateForecast,
  detectAnomalies,
  getExcludedDates,
  calculateAccuracyMetrics,
  getAccuracyRating,
  applyAdjustments,
  calculateAdjustmentImpact,
  defaultAnomalySettings
} from '../../utils/forecasting'

export interface ForecastingWorkbenchProps {
  // Product/Location context
  productId: string
  productName: string
  sku: string
  locationId: string
  locationName: string

  // Data
  salesHistory: SalesHistoryEntry[]
  blackoutDays: BlackoutDay[]
  modelConfigs: ForecastModelConfig[]
  forecastResults: ForecastResult[]
  adjustments: ForecastAdjustment[]
  horizonOptions: ForecastHorizonOption[]
  detectionSettings: AnomalyDetectionSettings

  // Callbacks
  onBlackoutChange?: (blackoutDays: BlackoutDay[]) => void
  onAdjustmentChange?: (adjustments: ForecastAdjustment[]) => void
  onForecastApply?: (result: ForecastResult) => void
  onBack?: () => void
}

type WorkbenchTab = 'overview' | 'blackouts' | 'adjustments'

export function ForecastingWorkbench({
  productId,
  productName,
  sku,
  locationId,
  locationName,
  salesHistory,
  blackoutDays,
  modelConfigs,
  forecastResults,
  adjustments,
  horizonOptions,
  detectionSettings: initialDetectionSettings,
  onBlackoutChange,
  onAdjustmentChange,
  onForecastApply,
  onBack
}: ForecastingWorkbenchProps) {
  // State
  const [selectedHorizon, setSelectedHorizon] = React.useState<ForecastHorizon>('medium')
  const [selectedModels, setSelectedModels] = React.useState<ForecastModelType[]>([
    'simple-moving-average',
    'holt-winters'
  ])
  const [activeTab, setActiveTab] = React.useState<WorkbenchTab>('overview')
  const [detectionSettings, setDetectionSettings] = React.useState(initialDetectionSettings || defaultAnomalySettings)
  const [localBlackoutDays, setLocalBlackoutDays] = React.useState(blackoutDays)
  const [localAdjustments, setLocalAdjustments] = React.useState(adjustments)
  const [showAdjustmentEditor, setShowAdjustmentEditor] = React.useState(false)
  const [editingAdjustment, setEditingAdjustment] = React.useState<ForecastAdjustment | null>(null)
  const [isRunningDetection, setIsRunningDetection] = React.useState(false)

  // Get selected horizon days
  const horizonDays = horizonOptions.find(h => h.horizon === selectedHorizon)?.days || 90

  // Calculate excluded dates
  const excludedDates = React.useMemo(() =>
    getExcludedDates(localBlackoutDays),
    [localBlackoutDays]
  )

  // Generate forecasts for selected models
  const computedForecasts = React.useMemo(() => {
    return selectedModels.map(modelType => {
      const config = modelConfigs.find(c => c.type === modelType)
      if (!config) return null

      const output = generateForecast({
        salesHistory,
        horizonDays,
        modelType,
        parameters: config.parameters,
        excludedDates
      })

      // Calculate accuracy using backtesting (holdout last 30 days)
      const holdoutDays = Math.min(30, Math.floor(salesHistory.length * 0.2))
      const trainingData = salesHistory.slice(0, -holdoutDays)
      const testData = salesHistory.slice(-holdoutDays)

      const testOutput = generateForecast({
        salesHistory: trainingData,
        horizonDays: holdoutDays,
        modelType,
        parameters: config.parameters,
        excludedDates
      })

      const accuracy = calculateAccuracyMetrics(
        testData.map(d => d.unitsSold),
        testOutput.points.map(p => p.value)
      )

      const result: ForecastResult = {
        id: `forecast-${modelType}-${Date.now()}`,
        productId,
        sku,
        productName,
        locationId,
        locationName,
        modelConfigId: config.id,
        modelType,
        modelName: config.name,
        horizon: selectedHorizon,
        horizonDays,
        points: output.points,
        dailyAverage: output.dailyAverage,
        weeklyTotal: output.weeklyTotal,
        monthlyTotal: output.monthlyTotal,
        accuracy,
        accuracyRating: getAccuracyRating(accuracy.mape),
        generatedAt: new Date().toISOString(),
        historyUsedFrom: salesHistory[0]?.date || '',
        historyUsedTo: salesHistory[salesHistory.length - 1]?.date || '',
        blackoutDaysExcluded: excludedDates.size
      }

      return result
    }).filter(Boolean) as ForecastResult[]
  }, [selectedModels, modelConfigs, salesHistory, horizonDays, excludedDates, productId, sku, productName, locationId, locationName, selectedHorizon])

  // Find recommended model
  const recommendedModel = React.useMemo(() => {
    let best: ForecastModelType | null = null
    let lowestMape = Infinity

    computedForecasts.forEach(f => {
      if (f.accuracy && f.accuracy.mape < lowestMape) {
        lowestMape = f.accuracy.mape
        best = f.modelType
      }
    })

    return best
  }, [computedForecasts])

  // Mark recommended
  const forecastsWithRecommendation = React.useMemo(() =>
    computedForecasts.map(f => ({
      ...f,
      isRecommended: f.modelType === recommendedModel
    })),
    [computedForecasts, recommendedModel]
  )

  // Get recommended forecast
  const recommendedForecast = forecastsWithRecommendation.find(f => f.isRecommended)

  // Calculate adjustment impact
  const adjustmentImpact = React.useMemo(() => {
    if (!recommendedForecast || localAdjustments.length === 0) return null

    const beforePoints = recommendedForecast.points
    const afterPoints = applyAdjustments(beforePoints, localAdjustments)

    return {
      before: beforePoints,
      after: afterPoints,
      impact: calculateAdjustmentImpact(beforePoints, afterPoints)
    }
  }, [recommendedForecast, localAdjustments])

  // Handlers
  const handleModelToggle = (modelType: ForecastModelType) => {
    setSelectedModels(prev =>
      prev.includes(modelType)
        ? prev.filter(m => m !== modelType)
        : [...prev, modelType]
    )
  }

  const handleRunDetection = async () => {
    setIsRunningDetection(true)

    // Simulate async detection
    await new Promise(resolve => setTimeout(resolve, 500))

    const result = detectAnomalies(salesHistory, detectionSettings)

    // Convert to blackout days
    const newBlackoutDays: BlackoutDay[] = result.anomalies.map((a, i) => ({
      id: `bd-auto-${i}-${Date.now()}`,
      productId,
      sku,
      productName,
      locationId,
      locationName,
      date: a.date,
      reason: a.reason,
      action: a.action,
      detectionMethod: a.detectionMethod,
      zScore: a.zScore,
      percentDeviation: a.percentDeviation,
      originalValue: a.originalValue,
      notes: '',
      createdAt: new Date().toISOString(),
      createdBy: 'system'
    }))

    setLocalBlackoutDays(newBlackoutDays)
    onBlackoutChange?.(newBlackoutDays)
    setIsRunningDetection(false)
  }

  const handleBlackoutActionChange = (date: string, newAction: BlackoutAction) => {
    const updated = localBlackoutDays.map(bd =>
      bd.date === date ? { ...bd, action: newAction } : bd
    )
    setLocalBlackoutDays(updated)
    onBlackoutChange?.(updated)
  }

  const handleAdjustmentSave = (adjustment: Omit<ForecastAdjustment, 'id' | 'createdAt'>) => {
    const newAdjustment: ForecastAdjustment = {
      ...adjustment,
      id: editingAdjustment?.id || `adj-${Date.now()}`,
      createdAt: editingAdjustment?.createdAt || new Date().toISOString()
    }

    const updated = editingAdjustment
      ? localAdjustments.map(a => a.id === editingAdjustment.id ? newAdjustment : a)
      : [...localAdjustments, newAdjustment]

    setLocalAdjustments(updated)
    onAdjustmentChange?.(updated)
    setShowAdjustmentEditor(false)
    setEditingAdjustment(null)
  }

  const handleAdjustmentToggle = (id: string, isActive: boolean) => {
    const updated = localAdjustments.map(a =>
      a.id === id ? { ...a, isActive } : a
    )
    setLocalAdjustments(updated)
    onAdjustmentChange?.(updated)
  }

  const handleAdjustmentDelete = (id: string) => {
    const updated = localAdjustments.filter(a => a.id !== id)
    setLocalAdjustments(updated)
    onAdjustmentChange?.(updated)
  }

  const handleApplyForecast = () => {
    if (recommendedForecast && onForecastApply) {
      // Apply adjustments to final forecast
      const finalPoints = applyAdjustments(recommendedForecast.points, localAdjustments)
      const finalForecast: ForecastResult = {
        ...recommendedForecast,
        points: finalPoints,
        dailyAverage: finalPoints.reduce((s, p) => s + p.value, 0) / finalPoints.length
      }
      onForecastApply(finalForecast)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            >
              <svg className="w-5 h-5 text-stone-600 dark:text-stone-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <div>
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
              Forecast Builder
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400">
              {sku} • {productName} @ {locationName}
            </p>
          </div>
        </div>

        <TimeHorizonSelector
          options={horizonOptions}
          selectedHorizon={selectedHorizon}
          onHorizonChange={setSelectedHorizon}
          size="sm"
        />
      </div>

      {/* Tab navigation */}
      <div className="border-b border-stone-200 dark:border-stone-700">
        <div className="flex gap-6">
          {[
            { id: 'overview' as WorkbenchTab, label: 'Overview' },
            { id: 'blackouts' as WorkbenchTab, label: 'Blackout Days', badge: localBlackoutDays.filter(b => b.action === 'flag-for-review').length },
            { id: 'adjustments' as WorkbenchTab, label: 'Adjustments', badge: localAdjustments.filter(a => a.isActive).length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                pb-3 text-sm font-medium border-b-2 transition-colors
                ${activeTab === tab.id
                  ? 'text-lime-600 dark:text-lime-400 border-lime-500'
                  : 'text-stone-500 dark:text-stone-400 border-transparent hover:text-stone-700 dark:hover:text-stone-300'
                }
              `}
            >
              {tab.label}
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="ml-2 px-1.5 py-0.5 text-xs rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Sales History & Forecast Chart */}
          <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900">
            <h3 className="text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">
              Sales History & Forecast Comparison
            </h3>
            <ForecastComparisonChart
              salesHistory={salesHistory}
              forecastResults={forecastsWithRecommendation}
              selectedModels={selectedModels}
              height={280}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Model Selection */}
            <ModelSelector
              modelConfigs={modelConfigs}
              forecastResults={forecastsWithRecommendation}
              selectedModels={selectedModels}
              onModelToggle={handleModelToggle}
              recommendedModel={recommendedModel}
            />

            {/* Side panel */}
            <div className="space-y-4">
              {/* Anomaly summary */}
              <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-stone-700 dark:text-stone-300">
                    Data Quality
                  </h3>
                  <button
                    onClick={() => setActiveTab('blackouts')}
                    className="text-xs text-lime-600 dark:text-lime-400 hover:underline"
                  >
                    Manage
                  </button>
                </div>
                <AnomalySummary
                  blackoutDays={localBlackoutDays}
                  onClick={() => setActiveTab('blackouts')}
                />
              </div>

              {/* Recommended model accuracy */}
              {recommendedForecast?.accuracy && (
                <AccuracyMetricsCard
                  metrics={recommendedForecast.accuracy}
                  modelName={recommendedForecast.modelName}
                  isRecommended
                />
              )}

              {/* Adjustment impact preview */}
              {adjustmentImpact && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-medium text-stone-700 dark:text-stone-300">
                      Adjustment Impact
                    </h3>
                    <button
                      onClick={() => setActiveTab('adjustments')}
                      className="text-xs text-lime-600 dark:text-lime-400 hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  <AdjustmentImpactPreview
                    beforePoints={adjustmentImpact.before}
                    afterPoints={adjustmentImpact.after}
                    impact={adjustmentImpact.impact}
                    height={100}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Footer with totals and actions */}
          <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800">
            <div className="flex items-center justify-between">
              <div className="flex gap-8 text-sm">
                <div>
                  <span className="text-stone-500 dark:text-stone-400">Daily Avg:</span>{' '}
                  <span className="font-semibold text-stone-900 dark:text-stone-100">
                    {recommendedForecast?.dailyAverage.toFixed(1) || '-'} units
                  </span>
                </div>
                <div>
                  <span className="text-stone-500 dark:text-stone-400">Weekly:</span>{' '}
                  <span className="font-semibold text-stone-900 dark:text-stone-100">
                    {recommendedForecast?.weeklyTotal.toFixed(0) || '-'} units
                  </span>
                </div>
                <div>
                  <span className="text-stone-500 dark:text-stone-400">Monthly:</span>{' '}
                  <span className="font-semibold text-stone-900 dark:text-stone-100">
                    {recommendedForecast?.monthlyTotal.toFixed(0) || '-'} units
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-600 transition-colors"
                >
                  Export CSV
                </button>
                <button
                  onClick={handleApplyForecast}
                  disabled={!recommendedForecast}
                  className="px-4 py-2 rounded-lg text-sm font-medium bg-lime-500 hover:bg-lime-600 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Apply Forecast
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'blackouts' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Calendar */}
          <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900">
            <BlackoutCalendar
              salesHistory={salesHistory}
              blackoutDays={localBlackoutDays}
              onDayToggle={(date) => {
                const bd = localBlackoutDays.find(b => b.date === date)
                if (bd) {
                  const newAction: BlackoutAction = bd.action === 'exclude' ? 'include-as-is' : 'exclude'
                  handleBlackoutActionChange(date, newAction)
                }
              }}
            />
          </div>

          {/* Detection panel and list */}
          <div className="space-y-4">
            <AnomalyDetectionPanel
              settings={detectionSettings}
              onSettingsChange={setDetectionSettings}
              blackoutDays={localBlackoutDays}
              onRunDetection={handleRunDetection}
              isRunning={isRunningDetection}
            />

            <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900">
              <h3 className="text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">
                Blackout Days ({localBlackoutDays.length})
              </h3>
              <BlackoutList
                blackoutDays={localBlackoutDays}
                onActionChange={handleBlackoutActionChange}
                maxItems={10}
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'adjustments' && (
        <div className="space-y-4">
          {showAdjustmentEditor ? (
            <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900">
              <h3 className="text-sm font-medium text-stone-700 dark:text-stone-300 mb-4">
                {editingAdjustment ? 'Edit Adjustment' : 'Add Adjustment'}
              </h3>
              <AdjustmentEditor
                adjustment={editingAdjustment || undefined}
                onSave={handleAdjustmentSave}
                onCancel={() => {
                  setShowAdjustmentEditor(false)
                  setEditingAdjustment(null)
                }}
                productId={productId}
                locationId={locationId}
                forecastId={recommendedForecast?.id}
              />
            </div>
          ) : (
            <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900">
              <AdjustmentList
                adjustments={localAdjustments}
                onToggle={handleAdjustmentToggle}
                onEdit={(adj) => {
                  setEditingAdjustment(adj)
                  setShowAdjustmentEditor(true)
                }}
                onDelete={handleAdjustmentDelete}
                onAdd={() => setShowAdjustmentEditor(true)}
              />
            </div>
          )}

          {/* Impact preview */}
          {!showAdjustmentEditor && adjustmentImpact && (
            <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900">
              <h3 className="text-sm font-medium text-stone-700 dark:text-stone-300 mb-3">
                Combined Impact
              </h3>
              <AdjustmentImpactPreview
                beforePoints={adjustmentImpact.before}
                afterPoints={adjustmentImpact.after}
                impact={adjustmentImpact.impact}
                height={150}
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ForecastingWorkbench
