import { useState } from 'react'
import { TransferDocumentForm } from './components/TransferDocumentForm'
import transfersData from '@/../product/sections/transfers/data.json'

type PreviewMode = 'active' | 'expired' | 'submitted'

/**
 * Preview wrapper for the external Transfer Document Upload Form
 * This shows what a shipping agent sees when they click the magic link
 */
export default function TransferDocumentFormPreview() {
  const [previewMode, setPreviewMode] = useState<PreviewMode>('active')

  // Get sample transfer data (in-transit transfer)
  const sampleTransfer = transfersData.transfers.find(t => t.status === 'in-transit') || transfersData.transfers[0]

  // Map transfer line items to the form format
  const products = sampleTransfer.lineItems.map((item) => ({
    sku: item.sku,
    productName: item.productName,
    quantity: item.quantity,
  }))

  // Find the shipping agent for this transfer
  const shippingAgent = transfersData.shippingAgents.find(
    agent => agent.name === sampleTransfer.carrier || agent.id === 'agent-001'
  ) || transfersData.shippingAgents[0]

  // Set expiration based on preview mode
  const getExpiresAt = () => {
    const now = new Date()
    switch (previewMode) {
      case 'expired':
        // Expired yesterday
        return new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString()
      case 'active':
      default:
        // Expires in 14 days
        return new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString()
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Preview Mode Controls */}
      <div className="fixed top-4 right-4 z-50 bg-white border border-slate-200 rounded-lg shadow-lg p-4">
        <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
          Preview Mode
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setPreviewMode('active')}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              previewMode === 'active'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setPreviewMode('expired')}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              previewMode === 'expired'
                ? 'bg-red-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Expired
          </button>
          <button
            onClick={() => setPreviewMode('submitted')}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              previewMode === 'submitted'
                ? 'bg-green-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Submitted
          </button>
        </div>
        <p className="text-xs text-slate-500 mt-2 max-w-[200px]">
          Toggle to preview different states of the magic link form
        </p>
      </div>

      {/* The actual form */}
      <TransferDocumentForm
        companyName="InventoryOps"
        transferId={sampleTransfer.id}
        transferNumber={sampleTransfer.transferNumber}
        shippingAgentName={shippingAgent.name}
        origin={sampleTransfer.sourceLocationName}
        destination={sampleTransfer.destinationLocationName}
        carrier={sampleTransfer.carrier || undefined}
        trackingNumber={sampleTransfer.trackingNumbers[0]?.number}
        products={products}
        pickupDate={sampleTransfer.scheduledDepartureDate}
        deliveryDate={sampleTransfer.scheduledArrivalDate}
        requiredDocuments={['bill-of-lading', 'proof-of-delivery', 'insurance-certificate']}
        expiresAt={getExpiresAt()}
        isExpired={previewMode === 'expired'}
        isSubmitted={previewMode === 'submitted'}
        onSubmit={(data) => {
          console.log('Transfer Document Form Submitted:', data)
          alert('Documents submitted! Check console for details.')
        }}
      />
    </div>
  )
}
