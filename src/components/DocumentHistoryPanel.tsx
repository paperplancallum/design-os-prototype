import { useState } from 'react'
import type {
  GeneratedDocument,
  DocumentSourceType,
} from '../../product/sections/documents/types'
import { FileText, ClipboardCheck, Truck, Download, ChevronDown, ChevronUp, Plus } from 'lucide-react'

export interface DocumentHistoryPanelProps {
  documents: GeneratedDocument[]
  sourceType: DocumentSourceType
  sourceId: string
  sourceRef: string
  onViewDocument?: (id: string) => void
  onDownloadDocument?: (id: string) => void
  onGenerateNew?: () => void
}

function getGenerateButtonLabel(sourceType: DocumentSourceType): string {
  switch (sourceType) {
    case 'purchase-order':
      return 'Generate PDF'
    case 'inspection':
      return 'Generate Brief'
    case 'transfer':
      return 'Generate Document'
    default:
      return 'Generate Document'
  }
}

function getSectionTitle(sourceType: DocumentSourceType): string {
  switch (sourceType) {
    case 'purchase-order':
      return 'Documents'
    case 'inspection':
      return 'Briefs'
    case 'transfer':
      return 'Shipping Documents'
    default:
      return 'Documents'
  }
}

function getIcon(sourceType: DocumentSourceType) {
  switch (sourceType) {
    case 'purchase-order':
      return FileText
    case 'inspection':
      return ClipboardCheck
    case 'transfer':
      return Truck
    default:
      return FileText
  }
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function DocumentHistoryPanel({
  documents,
  sourceType,
  sourceId,
  // sourceRef is available for future use (e.g., display in document list)
  // onViewDocument is available for future use (e.g., preview modal)
  onDownloadDocument,
  onGenerateNew,
}: DocumentHistoryPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true)

  const title = getSectionTitle(sourceType)
  const buttonLabel = getGenerateButtonLabel(sourceType)
  const Icon = getIcon(sourceType)

  // Filter documents for this specific source
  const sourceDocuments = documents.filter(
    (doc) => doc.sourceEntityType === sourceType && doc.sourceEntityId === sourceId
  )

  // Sort by date descending (newest first)
  const sortedDocuments = [...sourceDocuments].sort(
    (a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime()
  )

  return (
    <div className="border border-stone-200 dark:border-stone-700 rounded-lg overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between px-4 py-3 bg-stone-50 dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5 text-stone-500 dark:text-stone-400" />
          <span className="font-medium text-stone-900 dark:text-stone-100">{title}</span>
          {sortedDocuments.length > 0 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-stone-200 dark:bg-stone-600 text-stone-600 dark:text-stone-200 rounded-full">
              {sortedDocuments.length}
            </span>
          )}
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-stone-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-stone-400" />
        )}
      </button>

      {/* Content */}
      {isExpanded && (
        <div className="p-4 bg-white dark:bg-stone-900">
          {/* Generate Button */}
          <button
            onClick={onGenerateNew}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 mb-4 border-2 border-dashed border-stone-300 dark:border-stone-600 rounded-lg text-stone-600 dark:text-stone-400 hover:border-lime-500 hover:text-lime-600 dark:hover:border-lime-400 dark:hover:text-lime-400 transition-colors"
          >
            <Plus className="w-4 h-4" />
            {buttonLabel}
          </button>

          {/* Document List */}
          {sortedDocuments.length > 0 ? (
            <div className="space-y-2">
              {sortedDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 bg-stone-50 dark:bg-stone-800 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-stone-900 dark:text-stone-100 truncate">
                      {doc.documentName}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
                      <span>{formatDate(doc.generatedAt)}</span>
                      <span className="text-stone-300 dark:text-stone-600">·</span>
                      <span>{doc.generatedByName}</span>
                      <span className="text-stone-300 dark:text-stone-600">·</span>
                      <span>{formatFileSize(doc.fileSize)}</span>
                    </div>
                    {doc.notes && (
                      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400 italic">
                        {doc.notes}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => onDownloadDocument?.(doc.id)}
                    className="ml-4 p-2 text-stone-500 hover:text-lime-600 dark:text-stone-400 dark:hover:text-lime-400 hover:bg-lime-50 dark:hover:bg-lime-900/20 rounded-lg transition-colors"
                    title="Download"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-stone-500 dark:text-stone-400">
              <p>No {title.toLowerCase()} generated yet.</p>
              <p className="text-sm mt-1">
                Click "{buttonLabel}" to create one.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
