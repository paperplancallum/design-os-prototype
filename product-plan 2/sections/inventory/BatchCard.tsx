import type { Batch, BatchStage, PipelineStage, AmazonReconciliation } from '../types'

// Icons
const PackageIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
)

const CalendarIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
)

const TruckIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
  </svg>
)

const AlertIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
)

const PaperclipIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
  </svg>
)

const DotsIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
  </svg>
)

interface BatchCardProps {
  batch: Batch
  reconciliation?: AmazonReconciliation
  onView?: () => void
  onMoveBatch?: (newStage: BatchStage) => void
  allStages: PipelineStage[]
}

export function BatchCard({ batch, reconciliation, onView, onMoveBatch, allStages }: BatchCardProps) {
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '—'
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
  }

  const hasDiscrepancy = reconciliation?.status === 'discrepancy'
  const isOldBatch = batch.notes.toLowerCase().includes('fifo') || batch.notes.toLowerCase().includes('older')

  return (
    <div
      onClick={onView}
      className={`
        group bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700
        p-3 cursor-pointer transition-all duration-200
        hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-600
        ${hasDiscrepancy ? 'ring-2 ring-red-200 dark:ring-red-900' : ''}
        ${isOldBatch ? 'border-l-4 border-l-amber-400' : ''}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-slate-100 dark:bg-slate-700 rounded">
            <PackageIcon />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white font-mono">
              {batch.sku}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[140px]">
              {batch.productName}
            </p>
          </div>
        </div>
        <button
          onClick={(e) => { e.stopPropagation() }}
          className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <DotsIcon />
        </button>
      </div>

      {/* Quantity & Value */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <span className="text-lg font-semibold text-slate-900 dark:text-white">
            {batch.quantity.toLocaleString()}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">units</span>
        </div>
        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
          {formatCurrency(batch.totalCost)}
        </span>
      </div>

      {/* Supplier & PO */}
      <div className="text-xs text-slate-500 dark:text-slate-400 mb-3 space-y-1">
        <p className="truncate">{batch.supplierName}</p>
        <p className="font-mono text-indigo-600 dark:text-indigo-400">{batch.poNumber}</p>
      </div>

      {/* Dates */}
      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-2">
        <div className="flex items-center gap-1">
          <CalendarIcon />
          <span>Ordered {formatDate(batch.orderedDate)}</span>
        </div>
      </div>
      <div className="flex items-center gap-3 text-xs mb-3">
        <div className="flex items-center gap-1">
          <TruckIcon />
          <span className={batch.actualArrival ? 'text-green-600 dark:text-green-400' : 'text-slate-500 dark:text-slate-400'}>
            {batch.actualArrival ? `Arrived ${formatDate(batch.actualArrival)}` : `ETA ${formatDate(batch.expectedArrival)}`}
          </span>
        </div>
      </div>

      {/* Indicators */}
      <div className="flex items-center gap-2 flex-wrap">
        {batch.attachments.length > 0 && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-xs text-slate-600 dark:text-slate-300">
            <PaperclipIcon />
            {batch.attachments.length}
          </span>
        )}
        {hasDiscrepancy && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 dark:bg-red-900/30 rounded text-xs text-red-700 dark:text-red-400">
            <AlertIcon />
            {reconciliation?.discrepancy} units
          </span>
        )}
        {isOldBatch && (
          <span className="inline-flex items-center px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 rounded text-xs text-amber-700 dark:text-amber-400">
            FIFO
          </span>
        )}
      </div>

      {/* Notes preview */}
      {batch.notes && !isOldBatch && (
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 italic">
          {batch.notes}
        </p>
      )}

      {/* Stage move dropdown (visible on hover) */}
      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity">
        <select
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => onMoveBatch?.(e.target.value as BatchStage)}
          value={batch.stage}
          className="w-full text-xs py-1.5 px-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded text-slate-700 dark:text-slate-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {allStages.map(stage => (
            <option key={stage.id} value={stage.id}>
              Move to: {stage.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
