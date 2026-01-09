import { useRef } from 'react'
import {
  PulseCheck,
  KeyMetricsStrip,
  HealthCards,
  ActionNeeded,
  WeekTimeline,
  QuickActions
} from './components'
import type { DashboardPreviewProps, ActionItem } from '../../../product/sections/dashboard/types'

export function DashboardPreview({ data, onNavigate }: DashboardPreviewProps) {
  const actionSectionRef = useRef<HTMLDivElement>(null)

  const handlePulseClick = () => {
    if (data.actionItems.length > 0 && actionSectionRef.current) {
      actionSectionRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleActionClick = (item: ActionItem) => {
    onNavigate?.(item.navigateTo, item.entityId)
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
        {/* Header */}
        <div className="mb-2">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">Welcome to InventoryOps</p>
        </div>

        {/* Pulse Check - Hero */}
        <PulseCheck
          data={data.pulseCheck}
          onActionClick={handlePulseClick}
        />

        {/* Key Metrics Strip */}
        <KeyMetricsStrip
          data={data.keyMetrics}
          onNavigate={onNavigate}
        />

        {/* Health Cards */}
        <HealthCards
          inventoryHealth={data.inventoryHealth}
          cashFlow={data.cashFlow}
          onNavigate={onNavigate}
        />

        {/* Action Needed - only renders if items exist */}
        <div ref={actionSectionRef}>
          <ActionNeeded
            items={data.actionItems}
            onAction={handleActionClick}
          />
        </div>

        {/* Week Timeline */}
        <WeekTimeline days={data.timeline} />

        {/* Quick Actions */}
        <QuickActions onNavigate={onNavigate} />
      </div>
    </div>
  )
}
