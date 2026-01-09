'use client'

import { useState } from 'react'
import data from '@/../product/sections/inventory-intelligence/data.json'
import type {
  InventoryIntelligenceTab,
  ReplenishmentSuggestion,
  UrgencyOption,
  SalesForecast,
  SalesHistoryEntry,
  AccountForecastAdjustment,
  ForecastAdjustment,
  ShippingRoute,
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

  // Simplified forecasting state
  const [forecasts, setForecasts] = useState<SalesForecast[]>(
    (data.forecasts || []) as SalesForecast[]
  )
  const [salesHistory] = useState<SalesHistoryEntry[]>(
    (data.salesHistory || []) as SalesHistoryEntry[]
  )
  const [accountForecastAdjustments, setAccountForecastAdjustments] = useState<AccountForecastAdjustment[]>(
    ((data as { accountForecastAdjustments?: AccountForecastAdjustment[] }).accountForecastAdjustments || []) as AccountForecastAdjustment[]
  )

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
    setTransferSuggestions(
      transferSuggestions.map((s) =>
        s.id === id ? { ...s, status: 'accepted', acceptedAt: new Date().toISOString() } : s
      )
    )
    if (onNavigateToTransfer) {
      onNavigateToTransfer(id)
    }
  }

  const handleAcceptPOSuggestion = (id: string) => {
    setPOSuggestions(
      poSuggestions.map((s) =>
        s.id === id ? { ...s, status: 'accepted', acceptedAt: new Date().toISOString() } : s
      )
    )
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
    console.log('Refreshing suggestions...')
  }

  // Forecast handlers
  const handleToggleForecastEnabled = (id: string, enabled: boolean) => {
    setForecasts(forecasts.map(f =>
      f.id === id ? { ...f, isEnabled: enabled } : f
    ))
  }

  const handleUpdateForecast = (id: string, updates: Partial<SalesForecast>) => {
    setForecasts(forecasts.map(f =>
      f.id === id ? { ...f, ...updates } : f
    ))
  }

  const handleRecalculateForecast = (productId: string) => {
    console.log('Recalculating forecast for product:', productId)
  }

  // Account Forecast Adjustment handlers
  const handleAddAccountAdjustment = (adjustment: Omit<ForecastAdjustment, 'id' | 'createdAt'>) => {
    const newAdjustment: AccountForecastAdjustment = {
      id: `afa-${Date.now()}`,
      ...adjustment,
      createdAt: new Date().toISOString()
    }
    setAccountForecastAdjustments([...accountForecastAdjustments, newAdjustment])
  }

  const handleEditAccountAdjustment = (id: string, adjustment: Omit<ForecastAdjustment, 'id' | 'createdAt'>) => {
    setAccountForecastAdjustments(accountForecastAdjustments.map(a =>
      a.id === id ? { ...a, ...adjustment } : a
    ))
  }

  const handleRemoveAccountAdjustment = (id: string) => {
    setAccountForecastAdjustments(accountForecastAdjustments.filter(a => a.id !== id))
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
        routes={(data.routes || []) as ShippingRoute[]}
        urgencyOptions={data.urgencyOptions as UrgencyOption[]}
        onAcceptTransferSuggestion={handleAcceptTransferSuggestion}
        onAcceptPOSuggestion={handleAcceptPOSuggestion}
        onDismissSuggestion={handleDismissSuggestion}
        onSnoozeSuggestion={handleSnoozeSuggestion}
        onViewSuggestionDetail={handleViewSuggestionDetail}
        onRefreshSuggestions={handleRefreshSuggestions}
        // Forecasting props
        forecasts={forecasts}
        salesHistory={salesHistory}
        accountForecastAdjustments={accountForecastAdjustments}
        products={data.products || []}
        onUpdateForecast={handleUpdateForecast}
        onToggleEnabled={handleToggleForecastEnabled}
        onRecalculateForecast={handleRecalculateForecast}
        onAddAccountAdjustment={handleAddAccountAdjustment}
        onEditAccountAdjustment={handleEditAccountAdjustment}
        onRemoveAccountAdjustment={handleRemoveAccountAdjustment}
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
