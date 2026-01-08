import type { InboxRowProps } from '@/../product/sections/inbox/types'

// Icons
const ChevronRightIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
)

const ChevronDownIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
)

const PaperClipIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
  </svg>
)

const NoteIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
)

const TruckIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
  </svg>
)

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  const now = new Date()
  const isToday = date.toDateString() === now.toDateString()
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  const isYesterday = date.toDateString() === yesterday.toDateString()

  if (isToday) {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  }
  if (isYesterday) {
    return 'Yesterday'
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const formatFullDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

const getPreviewText = (content: string, maxLength = 60) => {
  const firstLine = content.split('\n')[0]
  if (firstLine.length <= maxLength) return firstLine
  return firstLine.slice(0, maxLength) + '...'
}

export function InboxRow({
  message,
  isExpanded,
  onToggleExpand,
  onViewPO,
  onViewTransfer,
}: InboxRowProps) {
  const isOutbound = message.direction === 'outbound'
  const isNote = message.direction === 'note'
  const hasAttachments = message.attachments && message.attachments.length > 0

  // Row background based on type and read status
  const rowBgClass = isNote
    ? 'bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/30'
    : message.isRead
    ? 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50'
    : 'bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30'

  // Determine source display (PO number or Agent name)
  const isPurchaseOrder = message.sourceType === 'purchase-order'
  const sourceLabel = isPurchaseOrder ? message.poNumber : message.agentName
  const sourceTarget = isPurchaseOrder ? message.supplierName : message.agentName

  // Sender display
  const senderDisplay = isNote
    ? 'Internal Note'
    : isOutbound
    ? `You to ${sourceTarget?.split(' ')[0] || 'Unknown'}`
    : message.senderName

  // Text weight based on read status
  const textWeight = message.isRead ? 'font-normal' : 'font-semibold'

  return (
    <div className={`border-b border-slate-200 dark:border-slate-700 last:border-b-0 ${rowBgClass}`}>
      {/* Collapsed row */}
      <button
        onClick={onToggleExpand}
        className="w-full px-4 py-3 flex items-start gap-3 text-left"
      >
        {/* Expand/collapse icon */}
        <div className="mt-0.5 text-slate-400 dark:text-slate-500">
          {isExpanded ? (
            <ChevronDownIcon className="w-4 h-4" />
          ) : (
            <ChevronRightIcon className="w-4 h-4" />
          )}
        </div>

        {/* Read indicator */}
        <div className="mt-1.5 flex-shrink-0">
          {isNote ? (
            <NoteIcon className="w-3.5 h-3.5 text-amber-500" />
          ) : message.isRead ? (
            <span className="block w-2 h-2 rounded-full border-2 border-slate-300 dark:border-slate-500" />
          ) : (
            <span className="block w-2 h-2 rounded-full bg-blue-500" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <span className={`text-sm ${textWeight} ${isNote ? 'text-amber-700 dark:text-amber-300' : 'text-slate-900 dark:text-white'}`}>
              {senderDisplay}
            </span>
            {isPurchaseOrder ? (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onViewPO?.()
                }}
                className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
              >
                {message.poNumber}
              </button>
            ) : (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onViewTransfer?.()
                  }}
                  className="text-xs text-cyan-600 dark:text-cyan-400 hover:underline font-medium"
                >
                  {message.transferNumber}
                </button>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  via {message.agentName}
                </span>
              </>
            )}
          </div>
          <p className={`text-sm ${textWeight} ${isNote ? 'text-amber-600 dark:text-amber-400' : 'text-slate-600 dark:text-slate-400'} truncate`}>
            {getPreviewText(message.content)}
          </p>
        </div>

        {/* Attachment indicator */}
        {hasAttachments && (
          <div className="flex-shrink-0 text-slate-400 dark:text-slate-500">
            <PaperClipIcon className="w-4 h-4" />
          </div>
        )}

        {/* Date */}
        <div className="flex-shrink-0 text-xs text-slate-500 dark:text-slate-400">
          {formatDate(message.timestamp)}
        </div>
      </button>

      {/* Expanded content */}
      {isExpanded && (
        <div className={`px-4 pb-4 pl-14 ${isNote ? 'bg-amber-50/50 dark:bg-amber-900/10' : ''}`}>
          <div className="border-t border-slate-200 dark:border-slate-700 pt-3">
            {/* Header with full date */}
            <div className="flex items-center gap-2 mb-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{formatFullDate(message.timestamp)}</span>
              {message.senderEmail && (
                <>
                  <span>-</span>
                  <span>{message.senderEmail}</span>
                </>
              )}
            </div>

            {/* Full message content */}
            <div className={`text-sm whitespace-pre-wrap ${isNote ? 'text-amber-700 dark:text-amber-300' : 'text-slate-700 dark:text-slate-300'}`}>
              {message.content}
            </div>

            {/* Attachments */}
            {hasAttachments && (
              <div className="mt-3 flex flex-wrap gap-2">
                {message.attachments!.map(att => (
                  <a
                    key={att.id}
                    href={att.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded text-xs hover:bg-slate-200 dark:hover:bg-slate-600"
                  >
                    <PaperClipIcon className="w-3.5 h-3.5" />
                    {att.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
