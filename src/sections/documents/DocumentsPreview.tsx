import { DocumentsView } from './components'
import documentsData from '../../../product/sections/documents/data.json'
import type { GeneratedDocument, DocumentsSummary, DocumentSourceType } from '../../../product/sections/documents/types'
import { useToast } from '../../hooks/useToast'

interface DocumentsPreviewProps {
  onNavigateToPO?: (poId: string) => void
  onNavigateToTransfer?: (transferId: string) => void
  onNavigateToInspection?: () => void
}

export default function DocumentsPreview({
  onNavigateToPO,
  onNavigateToTransfer,
  onNavigateToInspection,
}: DocumentsPreviewProps) {
  const documents = documentsData.documents as GeneratedDocument[]
  const summary = documentsData.summary as DocumentsSummary
  const { toast } = useToast()

  const getDocumentById = (id: string) => documents.find((d) => d.id === id)

  const handleViewDocument = (id: string) => {
    const doc = getDocumentById(id)
    toast({
      title: 'Opening preview',
      description: doc?.documentName || id,
      variant: 'info',
    })
  }

  const handleDownloadDocument = (id: string) => {
    const doc = getDocumentById(id)
    toast({
      title: 'Download started',
      description: doc?.documentName || id,
      variant: 'success',
    })
  }

  const handleDeleteDocument = (id: string) => {
    const doc = getDocumentById(id)
    toast({
      title: 'Document deleted',
      description: doc?.documentName || id,
      variant: 'success',
    })
  }

  const handleViewSourceRecord = (type: DocumentSourceType, id: string) => {
    switch (type) {
      case 'purchase-order':
        onNavigateToPO?.(id)
        break
      case 'transfer':
        onNavigateToTransfer?.(id)
        break
      case 'inspection':
        onNavigateToInspection?.()
        break
    }
  }

  return (
    <div className="p-6 bg-stone-100 dark:bg-stone-950 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-stone-900 dark:text-stone-100">
            Documents
          </h1>
          <p className="text-stone-500 dark:text-stone-400 mt-1">
            View and download all generated PDFs across the system
          </p>
        </div>

        {/* Documents View */}
        <DocumentsView
          documents={documents}
          summary={summary}
          onViewDocument={handleViewDocument}
          onDownloadDocument={handleDownloadDocument}
          onDeleteDocument={handleDeleteDocument}
          onViewSourceRecord={handleViewSourceRecord}
        />
      </div>
    </div>
  )
}
