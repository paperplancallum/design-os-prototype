import { useState } from 'react'
import type { Cost, CostTypeOption, CostType, PaymentStatus } from '../types'

interface CostTableRowProps {
  cost: Cost
  costTypes: CostTypeOption[]
  onView?: () => void
  onEdit?: () => void
  onDelete?: () => void
  onRecordPayment?: () => void
  onViewLinkedEntity?: () => void
}

// Icons
const EyeIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
)

const CreditCardIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
)

const DotsVerticalIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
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

const LinkIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
)

const ChevronDownIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
)

const typeColors: Record<CostType, { bg: string; text: string }> = {
  'product': { bg: 'bg-indigo-100 dark:bg-indigo-900/30', text: 'text-indigo-700 dark:text-indigo-300' },
  'shipping': { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300' },
  'duties': { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-300' },
  'inspection': { bg: 'bg-cyan-100 dark:bg-cyan-900/30', text: 'text-cyan-700 dark:text-cyan-300' },
  'storage': { bg: 'bg-slate-100 dark:bg-slate-700', text: 'text-slate-700 dark:text-slate-300' },
}

const statusColors: Record<PaymentStatus, { bg: string; text: string; dot: string }> = {
  'unpaid': { bg: 'bg-slate-100 dark:bg-slate-700', text: 'text-slate-700 dark:text-slate-300', dot: 'bg-slate-400' },
  'partial': { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300', dot: 'bg-amber-500' },
  'paid': { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-500' },
  'overdue': { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300', dot: 'bg-red-500' },
}

const statusLabels: Record<PaymentStatus, string> = {
  'unpaid': 'Unpaid',
  'partial': 'Partial',
  'paid': 'Paid',
  'overdue': 'Overdue',
}

export function CostTableRow({
  cost,
  costTypes,
  onView,
  onEdit,
  onDelete,
  onRecordPayment,
  onViewLinkedEntity,
}: CostTableRowProps) {
  const [showMenu, setShowMenu] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const typeStyle = typeColors[cost.type]
  const statusStyle = statusColors[cost.status]
  const typeLabel = costTypes.find(t => t.id === cost.type)?.label || cost.type

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const hasSchedule = cost.paymentSchedule.length > 1 || cost.payments.length > 0

  return (
    <>
      <tr className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
        {/* Date */}
        <td className="px-4 py-3">
          <span className="text-sm text-slate-600 dark:text-slate-400">
            {formatDate(cost.date)}
          </span>
        </td>

        {/* Description */}
        <td className="px-4 py-3">
          <div className="flex items-center gap-2">
            {hasSchedule && (
              <button
                onClick={() => setExpanded(!expanded)}
                className={`p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-transform ${expanded ? 'rotate-180' : ''}`}
              >
                <ChevronDownIcon />
              </button>
            )}
            <button
              onClick={onView}
              className="text-sm font-medium text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 text-left"
            >
              {cost.description}
            </button>
          </div>
        </td>

        {/* Type */}
        <td className="px-4 py-3">
          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${typeStyle.bg} ${typeStyle.text}`}>
            {typeLabel}
          </span>
        </td>

        {/* Linked Entity */}
        <td className="px-4 py-3">
          <button
            onClick={onViewLinkedEntity}
            className="inline-flex items-center gap-1 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
          >
            {cost.linkedEntityName}
            <LinkIcon />
          </button>
        </td>

        {/* Amount */}
        <td className="px-4 py-3">
          <span className="text-sm font-medium text-slate-900 dark:text-white">
            ${cost.amount.toLocaleString()}
          </span>
        </td>

        {/* Paid */}
        <td className="px-4 py-3">
          <span className="text-sm text-emerald-600 dark:text-emerald-400">
            ${cost.paidAmount.toLocaleString()}
          </span>
        </td>

        {/* Balance */}
        <td className="px-4 py-3">
          <span className={`text-sm font-medium ${cost.balance > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500 dark:text-slate-400'}`}>
            ${cost.balance.toLocaleString()}
          </span>
        </td>

        {/* Status */}
        <td className="px-4 py-3">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
            {statusLabels[cost.status]}
          </span>
        </td>

        {/* Actions */}
        <td className="px-4 py-3">
          <div className="flex items-center justify-end gap-1">
            {cost.balance > 0 && (
              <button
                onClick={onRecordPayment}
                className="p-1.5 text-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                title="Record Payment"
              >
                <CreditCardIcon />
              </button>
            )}
            <button
              onClick={onView}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
              title="View"
            >
              <EyeIcon />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <DotsVerticalIcon />
              </button>
              {showMenu && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowMenu(false)}
                  />
                  <div className="absolute right-0 top-full mt-1 z-20 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 py-1 min-w-[120px]">
                    <button
                      onClick={() => {
                        onEdit?.()
                        setShowMenu(false)
                      }}
                      className="w-full px-3 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2"
                    >
                      <PencilIcon />
                      Edit
                    </button>
                    <div className="border-t border-slate-200 dark:border-slate-700 my-1" />
                    <button
                      onClick={() => {
                        onDelete?.()
                        setShowMenu(false)
                      }}
                      className="w-full px-3 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                    >
                      <TrashIcon />
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </td>
      </tr>

      {/* Expanded Payment Schedule */}
      {expanded && hasSchedule && (
        <tr className="bg-slate-50 dark:bg-slate-800/50">
          <td colSpan={9} className="px-4 py-3">
            <div className="ml-8 space-y-3">
              {/* Payment Schedule */}
              {cost.paymentSchedule.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                    Payment Schedule
                  </p>
                  <div className="space-y-1">
                    {cost.paymentSchedule.map(item => (
                      <div key={item.id} className="flex items-center gap-4 text-sm">
                        <span className={`w-2 h-2 rounded-full ${item.paidDate ? 'bg-emerald-500' : new Date(item.dueDate) < new Date() ? 'bg-red-500' : 'bg-slate-300 dark:bg-slate-600'}`} />
                        <span className="text-slate-600 dark:text-slate-400 w-40">{item.description}</span>
                        <span className="text-slate-900 dark:text-white font-medium w-24">${item.amount.toLocaleString()}</span>
                        <span className="text-slate-500 dark:text-slate-400 w-28">Due: {formatDate(item.dueDate)}</span>
                        {item.paidDate ? (
                          <span className="text-emerald-600 dark:text-emerald-400">Paid {formatDate(item.paidDate)}</span>
                        ) : new Date(item.dueDate) < new Date() ? (
                          <span className="text-red-600 dark:text-red-400">Overdue</span>
                        ) : (
                          <span className="text-slate-400">Pending</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Payment History */}
              {cost.payments.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                    Payment History
                  </p>
                  <div className="space-y-1">
                    {cost.payments.map(payment => (
                      <div key={payment.id} className="flex items-center gap-4 text-sm">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-slate-600 dark:text-slate-400 w-40">{formatDate(payment.date)}</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-medium w-24">${payment.amount.toLocaleString()}</span>
                        <span className="text-slate-500 dark:text-slate-400">{payment.method}</span>
                        <span className="text-slate-400 text-xs">{payment.reference}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  )
}
