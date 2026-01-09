import { useState } from 'react'
import { SupplierInvoiceForm } from './components/SupplierInvoiceForm'
import poData from '@/../product/sections/purchase-orders/data.json'

type PreviewMode = 'active' | 'expired' | 'submitted'

/**
 * Preview wrapper for the external Supplier Invoice Form
 * This shows what a supplier sees when they click the magic link
 */
export default function SupplierInvoiceFormPreview() {
  const [previewMode, setPreviewMode] = useState<PreviewMode>('active')

  // Get sample PO data
  const samplePO = poData.purchaseOrders[0]

  // Map PO line items to the form format
  const lineItems = samplePO.lineItems.map((item) => ({
    id: item.id,
    sku: item.sku,
    productName: item.productName,
    quantity: item.quantity,
    unitCost: item.unitCost,
  }))

  // Set expiration based on preview mode
  const getExpiresAt = () => {
    const now = new Date()
    switch (previewMode) {
      case 'expired':
        // Expired yesterday
        return new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString()
      case 'active':
      default:
        // Expires in 7 days
        return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString()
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
      <SupplierInvoiceForm
        companyName="InventoryOps"
        poNumber={samplePO.poNumber}
        supplierName={samplePO.supplierName}
        orderDate={samplePO.orderDate}
        expectedDate={samplePO.expectedDate}
        lineItems={lineItems}
        expiresAt={getExpiresAt()}
        isExpired={previewMode === 'expired'}
        isSubmitted={previewMode === 'submitted'}
        onSubmit={(data) => {
          console.log('Supplier Invoice Form Submitted:', data)
          alert('Form submitted! Check console for details.')
        }}
      />
    </div>
  )
}
