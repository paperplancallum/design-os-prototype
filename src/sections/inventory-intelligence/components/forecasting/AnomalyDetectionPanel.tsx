/**
 * Anomaly Detection Panel Component
 *
 * Controls for anomaly detection settings and summary display.
 */

import * as React from 'react'
import type { AnomalyDetectionSettings, BlackoutDay } from '../../../../../product/sections/inventory-intelligence/types'
import { defaultSettings } from '../../utils/forecasting'

export interface AnomalyDetectionPanelProps {
  settings: AnomalyDetectionSettings
  onSettingsChange: (settings: AnomalyDetectionSettings) => void
  blackoutDays: BlackoutDay[]
  onRunDetection: () => void
  isRunning?: boolean
}

export function AnomalyDetectionPanel({
  settings: propSettings,
  onSettingsChange,
  blackoutDays,
  onRunDetection,
  isRunning = false
}: AnomalyDetectionPanelProps) {
  // Merge with defaults to ensure all fields exist
  const settings = React.useMemo(() => ({
    ...defaultSettings,
    ...propSettings
  }), [propSettings])

  // Calculate summary stats
  const stats = React.useMemo(() => {
    const excluded = blackoutDays.filter(b => b.action === 'exclude').length
    const flagged = blackoutDays.filter(b => b.action === 'flag-for-review').length
    const included = blackoutDays.filter(b => b.action === 'include-as-is').length
    const autoDetected = blackoutDays.filter(b =>
      b.reason === 'auto-detected-dip' || b.reason === 'auto-detected-spike'
    ).length

    return { excluded, flagged, included, autoDetected, total: blackoutDays.length }
  }, [blackoutDays])

  const handleThresholdChange = (key: 'dipThreshold' | 'spikeThreshold', value: number) => {
    onSettingsChange({
      ...settings,
      [key]: value
    })
  }

  const handleToggle = (key: keyof AnomalyDetectionSettings) => {
    onSettingsChange({
      ...settings,
      [key]: !settings[key]
    })
  }

  return (
    <div className="space-y-4">
      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">
            {stats.excluded}
          </div>
          <div className="text-xs text-red-600/80 dark:text-red-400/80">
            Excluded
          </div>
        </div>

        <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
            {stats.flagged}
          </div>
          <div className="text-xs text-orange-600/80 dark:text-orange-400/80">
            To Review
          </div>
        </div>

        <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {stats.included}
          </div>
          <div className="text-xs text-green-600/80 dark:text-green-400/80">
            Included
          </div>
        </div>

        <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
          <div className="text-2xl font-bold text-stone-600 dark:text-stone-400">
            {stats.autoDetected}
          </div>
          <div className="text-xs text-stone-500 dark:text-stone-400">
            Auto-detected
          </div>
        </div>
      </div>

      {/* Detection settings */}
      <div className="p-4 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 space-y-4">
        <h4 className="font-medium text-stone-900 dark:text-stone-100">
          Detection Settings
        </h4>

        {/* Z-Score thresholds */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-stone-600 dark:text-stone-400 mb-1.5">
              Dip Threshold (Z-Score)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="-4"
                max="-1"
                step="0.5"
                value={settings.dipThreshold}
                onChange={(e) => handleThresholdChange('dipThreshold', parseFloat(e.target.value))}
                className="flex-1 h-2 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-lime-500"
              />
              <span className="w-12 text-sm font-mono text-stone-700 dark:text-stone-300">
                {settings.dipThreshold.toFixed(1)}
              </span>
            </div>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              More negative = more aggressive dip detection
            </p>
          </div>

          <div>
            <label className="block text-sm text-stone-600 dark:text-stone-400 mb-1.5">
              Spike Threshold (Z-Score)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="1"
                max="4"
                step="0.5"
                value={settings.spikeThreshold}
                onChange={(e) => handleThresholdChange('spikeThreshold', parseFloat(e.target.value))}
                className="flex-1 h-2 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-lime-500"
              />
              <span className="w-12 text-sm font-mono text-stone-700 dark:text-stone-300">
                {settings.spikeThreshold.toFixed(1)}
              </span>
            </div>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              Lower = more aggressive spike detection
            </p>
          </div>
        </div>

        {/* Toggle settings */}
        <div className="space-y-3 pt-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.autoExcludeDips}
              onChange={() => handleToggle('autoExcludeDips')}
              className="w-4 h-4 rounded border-stone-300 dark:border-stone-600 text-lime-500 focus:ring-lime-500"
            />
            <span className="text-sm text-stone-700 dark:text-stone-300">
              Auto-exclude detected dips
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.autoExcludeStockouts}
              onChange={() => handleToggle('autoExcludeStockouts')}
              className="w-4 h-4 rounded border-stone-300 dark:border-stone-600 text-lime-500 focus:ring-lime-500"
            />
            <span className="text-sm text-stone-700 dark:text-stone-300">
              Auto-exclude likely stockouts
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.flagSpikesForReview}
              onChange={() => handleToggle('flagSpikesForReview')}
              className="w-4 h-4 rounded border-stone-300 dark:border-stone-600 text-lime-500 focus:ring-lime-500"
            />
            <span className="text-sm text-stone-700 dark:text-stone-300">
              Flag spikes for review (don't auto-exclude)
            </span>
          </label>
        </div>

        {/* Run detection button */}
        <div className="pt-2">
          <button
            onClick={onRunDetection}
            disabled={isRunning}
            className={`
              w-full px-4 py-2 rounded-lg font-medium transition-colors
              ${isRunning
                ? 'bg-stone-100 dark:bg-stone-800 text-stone-400 cursor-not-allowed'
                : 'bg-lime-500 hover:bg-lime-600 text-white'
              }
            `}
          >
            {isRunning ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                  <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                </svg>
                Running Detection...
              </span>
            ) : (
              'Run Anomaly Detection'
            )}
          </button>
        </div>

        {/* Reset to defaults */}
        <button
          onClick={() => onSettingsChange(defaultSettings)}
          className="text-xs text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-300"
        >
          Reset to defaults
        </button>
      </div>

      {/* Help text */}
      <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <div className="flex gap-2">
          <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <div className="text-sm text-blue-700 dark:text-blue-300">
            <strong>How it works:</strong> Z-score measures how many standard deviations a value is from the mean.
            Values below the dip threshold are likely stockouts or data issues.
            Values above the spike threshold could be legitimate (promotions, viral moments) or anomalies.
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Compact anomaly summary for inline display
 */
export function AnomalySummary({
  blackoutDays,
  onClick
}: {
  blackoutDays: BlackoutDay[]
  onClick?: () => void
}) {
  const excluded = blackoutDays.filter(b => b.action === 'exclude').length
  const flagged = blackoutDays.filter(b => b.action === 'flag-for-review').length

  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-3 px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors"
    >
      {excluded > 0 && (
        <span className="flex items-center gap-1 text-sm">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-red-600 dark:text-red-400 font-medium">{excluded}</span>
          <span className="text-stone-500 dark:text-stone-400">excluded</span>
        </span>
      )}
      {flagged > 0 && (
        <span className="flex items-center gap-1 text-sm">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-orange-600 dark:text-orange-400 font-medium">{flagged}</span>
          <span className="text-stone-500 dark:text-stone-400">to review</span>
        </span>
      )}
      {excluded === 0 && flagged === 0 && (
        <span className="text-sm text-stone-500 dark:text-stone-400">
          No anomalies detected
        </span>
      )}
    </button>
  )
}

export default AnomalyDetectionPanel
