import type { Batch, BatchStage, PipelineStage, AmazonReconciliation } from '../types'

// Icons
const EyeIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
)

const PencilIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
)

const TrashIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
)

const AlertIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
)

interface BatchTableRowProps {
  batch: Batch
  stages: PipelineStage[]
  reconciliation?: AmazonReconciliation
  onView?: () => void
  onEdit?: () => void
  onDelete?: () => void
  onMoveBatch?: (newStage: BatchStage) => void
}

const stageColors: Record<BatchStage, { bg: string; text: string; dot: string }> = {
  'ordered': { bg: 'bg-slate-100 dark:bg-slate-700', text: 'text-slate-700 dark:text-slate-300', dot: 'bg-slate-400' },
  'factory': { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300', dot: 'bg-blue-500' },
  'inspected': { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-300', dot: 'bg-purple-500' },
  'in-transit': { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  'warehouse': { bg: 'bg-cyan-100 dark:bg-cyan-900/30', text: 'text-cyan-700 dark:text-cyan-300', dot: 'bg-cyan-500' },
  'amazon': { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-300', dot: 'bg-green-500' },
}

export function BatchTableRow({ batch, stages, reconciliation, onView, onEdit, onDelete, onMoveBatch }: BatchTableRowProps) {
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '—'
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
  }

  const stageLabel = stages.find(s => s.id === batch.stage)?.label || batch.stage
  const colors = stageColors[batch.stage]
  const hasDiscrepancy = reconciliation?.status === 'discrepancy'
  const isOldBatch = batch.notes.toLowerCase().includes('fifo') || batch.notes.toLowerCase().includes('older')

  return (
    <tr className={`
      group hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors
      ${hasDiscrepancy ? 'bg-red-50/50 dark:bg-red-900/10' : ''}
    `}>
      {/* SKU */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          {isOldBatch && (
            <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" title="FIFO priority" />
          )}
          <span className="text-sm font-mono font-medium text-slate-900 dark:text-white">
            {batch.sku}
          </span>
        </div>
      </td>

      {/* Product */}
      <td className="px-4 py-3">
        <p className="text-sm text-slate-700 dark:text-slate-200 max-w-[200px] truncate">
          {batch.productName}
        </p>
      </td>

      {/* Quantity */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-900 dark:text-white">
            {batch.quantity.toLocaleString()}
          </span>
          {hasDiscrepancy && (
            <span className="inline-flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
              <AlertIcon />
              {reconciliation?.discrepancy}
            </span>
          )}
        </div>
      </td>

      {/* Stage */}
      <td className="px-4 py-3">
        <select
          value={batch.stage}
          onChange={(e) => onMoveBatch?.(e.target.value as BatchStage)}
          className={`
            appearance-none px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer
            border-0 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1
            ${colors.bg} ${colors.text}
          `}
        >
          {stages.map(stage => (
            <option key={stage.id} value={stage.id}>{stage.label}</option>
          ))}
        </select>
      </td>

      {/* Supplier */}
      <td className="px-4 py-3">
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-[150px] truncate">
          {batch.supplierName}
        </p>
      </td>

      {/* PO */}
      <td className="px-4 py-3">
        <span className="text-sm font-mono text-indigo-600 dark:text-indigo-400">
          {batch.poNumber}
        </span>
      </td>

      {/* ETA / Arrival */}
      <td className="px-4 py-3">
        <span className={`text-sm ${batch.actualArrival ? 'text-green-600 dark:text-green-400' : 'text-slate-500 dark:text-slate-400'}`}>
          {batch.actualArrival ? formatDate(batch.actualArrival) : formatDate(batch.expectedArrival)}
        </span>
      </td>

      {/* Cost */}
      <td className="px-4 py-3">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
          {formatCurrency(batch.totalCost)}
        </span>
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onView}
            className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded transition-colors"
            title="View details"
          >
            <EyeIcon />
          </button>
          <button
            onClick={onEdit}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
            title="Edit batch"
          >
            <PencilIcon />
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
            title="Delete batch"
          >
            <TrashIcon />
          </button>
        </div>
      </td>
    </tr>
  )
}
