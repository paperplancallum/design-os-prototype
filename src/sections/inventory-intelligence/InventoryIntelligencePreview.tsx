'use client'

import { useState } from 'react'
import data from '@/../product/sections/inventory-intelligence/data.json'
import type {
  InventoryIntelligenceTab,
  ReplenishmentSuggestion,
  UrgencyOption,
  SalesForecast,
  SalesHistoryEntry,
  BlackoutDay,
  ForecastModelConfig,
  ForecastResult,
  ForecastAdjustment,
  ForecastHorizonOption,
  AnomalyDetectionSettings,
} from '@/../product/sections/inventory-intelligence/types'
import { InventoryIntelligenceView } from './components/InventoryIntelligenceView'
import { SuggestionDetail } from './components/SuggestionDetail'

interface InventoryIntelligencePreviewProps {
  onNavigateToTransfer?: (transferId: string) => void
  onNavigateToPO?: (poId: string) => void
}

export default function InventoryIntelligencePreview({
  onNavigateToTransfer,
  onNavigateToPO,
}: InventoryIntelligencePreviewProps = {}) {
  // Active tab state
  const [activeTab, setActiveTab] = useState<InventoryIntelligenceTab>('dashboard')

  // Modal states
  const [showSuggestionDetail, setShowSuggestionDetail] = useState(false)
  const [selectedSuggestion, setSelectedSuggestion] = useState<ReplenishmentSuggestion | null>(null)

  // Suggestions state
  const [transferSuggestions, setTransferSuggestions] = useState<ReplenishmentSuggestion[]>(
    data.transferSuggestions as ReplenishmentSuggestion[]
  )
  const [poSuggestions, setPOSuggestions] = useState<ReplenishmentSuggestion[]>(
    data.poSuggestions as ReplenishmentSuggestion[]
  )

  // Forecasting state
  const [forecasts] = useState<SalesForecast[]>(
    (data.forecasts || []) as SalesForecast[]
  )
  const [salesHistory] = useState<SalesHistoryEntry[]>(
    (data.salesHistory || []) as SalesHistoryEntry[]
  )
  const [blackoutDays, setBlackoutDays] = useState<BlackoutDay[]>(
    (data.blackoutDays || []) as BlackoutDay[]
  )
  const [forecastModels] = useState<ForecastModelConfig[]>(
    (data.forecastModels || []) as ForecastModelConfig[]
  )
  const [forecastResults] = useState<ForecastResult[]>(
    (data.forecastResults || []) as ForecastResult[]
  )
  const [forecastAdjustments, setForecastAdjustments] = useState<ForecastAdjustment[]>(
    (data.forecastAdjustments || []) as ForecastAdjustment[]
  )
  const horizonOptions: ForecastHorizonOption[] = (data.horizonOptions || [
    { horizon: 'short', days: 30, label: '30 Days' },
    { horizon: 'medium', days: 90, label: '90 Days' },
    { horizon: 'long', days: 180, label: '6 Months' },
    { horizon: 'extra-long', days: 365, label: '12 Months' }
  ]) as ForecastHorizonOption[]
  const detectionSettings: AnomalyDetectionSettings = (data.detectionSettings || {
    method: 'z-score',
    zScoreThreshold: 2.5,
    dipThreshold: -2.5,
    spikeThreshold: 2.5,
    minHistoryDays: 14,
    autoExcludeDips: true,
    autoExcludeStockouts: true,
    flagSpikesForReview: true
  }) as AnomalyDetectionSettings

  // Suggestion handlers
  const handleViewSuggestionDetail = (id: string) => {
    const suggestion =
      transferSuggestions.find((s) => s.id === id) || poSuggestions.find((s) => s.id === id)
    if (suggestion) {
      setSelectedSuggestion(suggestion)
      setShowSuggestionDetail(true)
    }
  }

  const handleAcceptTransferSuggestion = (id: string) => {
    // Mark as accepted
    setTransferSuggestions(
      transferSuggestions.map((s) =>
        s.id === id ? { ...s, status: 'accepted', acceptedAt: new Date().toISOString() } : s
      )
    )
    // Navigate to transfer form if callback provided
    if (onNavigateToTransfer) {
      onNavigateToTransfer(id)
    }
  }

  const handleAcceptPOSuggestion = (id: string) => {
    // Mark as accepted
    setPOSuggestions(
      poSuggestions.map((s) =>
        s.id === id ? { ...s, status: 'accepted', acceptedAt: new Date().toISOString() } : s
      )
    )
    // Navigate to PO form if callback provided
    if (onNavigateToPO) {
      onNavigateToPO(id)
    }
  }

  const handleDismissSuggestion = (id: string, reason?: string) => {
    const updateSuggestion = (s: ReplenishmentSuggestion) =>
      s.id === id ? { ...s, status: 'dismissed' as const, dismissedReason: reason || null } : s

    setTransferSuggestions(transferSuggestions.map(updateSuggestion))
    setPOSuggestions(poSuggestions.map(updateSuggestion))
  }

  const handleSnoozeSuggestion = (id: string, until: string) => {
    const updateSuggestion = (s: ReplenishmentSuggestion) =>
      s.id === id ? { ...s, status: 'snoozed' as const, snoozedUntil: until } : s

    setTransferSuggestions(transferSuggestions.map(updateSuggestion))
    setPOSuggestions(poSuggestions.map(updateSuggestion))
  }

  const handleRefreshSuggestions = () => {
    // In a real app, this would trigger a recalculation
    console.log('Refreshing suggestions...')
  }

  return (
    <>
      <InventoryIntelligenceView
        activeTab={activeTab}
        onTabChange={setActiveTab}
        dashboardSummary={data.dashboardSummary}
        transferSuggestions={transferSuggestions.filter((s) => s.status === 'pending')}
        poSuggestions={poSuggestions.filter((s) => s.status === 'pending')}
        locations={data.locations}
        urgencyOptions={data.urgencyOptions as UrgencyOption[]}
        onAcceptTransferSuggestion={handleAcceptTransferSuggestion}
        onAcceptPOSuggestion={handleAcceptPOSuggestion}
        onDismissSuggestion={handleDismissSuggestion}
        onSnoozeSuggestion={handleSnoozeSuggestion}
        onViewSuggestionDetail={handleViewSuggestionDetail}
        onRefreshSuggestions={handleRefreshSuggestions}
        // Forecasting props
        forecasts={forecasts}
        products={data.products || []}
        allLocations={data.allLocations || []}
        forecastSources={data.forecastSources || []}
        onCreateForecast={() => console.log('Create forecast')}
        onDeleteForecast={(id) => console.log('Delete forecast', id)}
        salesHistory={salesHistory}
        blackoutDays={blackoutDays}
        forecastModels={forecastModels}
        forecastResults={forecastResults}
        forecastAdjustments={forecastAdjustments}
        horizonOptions={horizonOptions}
        detectionSettings={detectionSettings}
        onBlackoutChange={setBlackoutDays}
        onAdjustmentChange={setForecastAdjustments}
        onForecastApply={(result) => console.log('Apply forecast', result)}
      />

      {/* Suggestion Detail Modal */}
      {showSuggestionDetail && selectedSuggestion && (
        <SuggestionDetail
          suggestion={selectedSuggestion}
          onAccept={() => {
            if (selectedSuggestion.type === 'transfer') {
              handleAcceptTransferSuggestion(selectedSuggestion.id)
            } else {
              handleAcceptPOSuggestion(selectedSuggestion.id)
            }
            setShowSuggestionDetail(false)
            setSelectedSuggestion(null)
          }}
          onDismiss={(reason) => {
            handleDismissSuggestion(selectedSuggestion.id, reason)
            setShowSuggestionDetail(false)
            setSelectedSuggestion(null)
          }}
          onSnooze={(until) => {
            handleSnoozeSuggestion(selectedSuggestion.id, until)
            setShowSuggestionDetail(false)
            setSelectedSuggestion(null)
          }}
          onClose={() => {
            setShowSuggestionDetail(false)
            setSelectedSuggestion(null)
          }}
        />
      )}
    </>
  )
}
