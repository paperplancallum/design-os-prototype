import { useState } from 'react'
import { ShippingInvoiceForm } from './components/ShippingInvoiceForm'
import transfersData from '@/../product/sections/transfers/data.json'

type PreviewMode = 'active' | 'expired' | 'submitted'

/**
 * Preview wrapper for the external Shipping Invoice Form
 * This shows what a shipping agent sees when submitting their invoice
 */
export default function ShippingInvoiceFormPreview() {
  const [previewMode, setPreviewMode] = useState<PreviewMode>('active')

  // Get sample transfer data (completed transfer with costs)
  const sampleTransfer = transfersData.transfers.find(t => t.status === 'completed') || transfersData.transfers[0]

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

  // Get expected costs from the transfer quote
  const expectedCosts = sampleTransfer.costs

  // Set expiration based on preview mode
  const getExpiresAt = () => {
    const now = new Date()
    switch (previewMode) {
      case 'expired':
        // Expired yesterday
        return new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString()
      case 'active':
      default:
        // Expires in 30 days
        return new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  }

  // Get shipping method label
  const getShippingMethodLabel = (method: string) => {
    const labels: Record<string, string> = {
      'ocean-fcl': 'Ocean Freight (FCL)',
      'ocean-lcl': 'Ocean Freight (LCL)',
      'air-freight': 'Air Freight',
      'air-express': 'Air Express',
      'ground': 'Ground/Truck',
      'rail': 'Rail',
      'courier': 'Courier/Parcel',
    }
    return labels[method] || method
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
                ? 'bg-emerald-600 text-white'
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
      <ShippingInvoiceForm
        companyName="InventoryOps"
        transferId={sampleTransfer.id}
        transferNumber={sampleTransfer.transferNumber}
        shippingAgentName={shippingAgent.name}
        origin={sampleTransfer.sourceLocationName}
        destination={sampleTransfer.destinationLocationName}
        carrier={sampleTransfer.carrier || undefined}
        shippingMethod={getShippingMethodLabel(sampleTransfer.shippingMethod)}
        products={products}
        totalUnits={sampleTransfer.totalUnits}
        departureDate={sampleTransfer.scheduledDepartureDate}
        arrivalDate={sampleTransfer.scheduledArrivalDate}
        expectedCosts={expectedCosts}
        expiresAt={getExpiresAt()}
        isExpired={previewMode === 'expired'}
        isSubmitted={previewMode === 'submitted'}
        onSubmit={(data) => {
          console.log('Shipping Invoice Form Submitted:', data)
          alert('Invoice submitted! Check console for details.')
        }}
      />
    </div>
  )
}
