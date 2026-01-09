import { useState } from 'react'
import { SupplierInvoicesView, SupplierInvoiceReview } from './components'
import type { SupplierInvoice, SupplierInvoiceStatus } from '@/../product/sections/supplier-invoices/types'
import invoiceData from '@/../product/sections/supplier-invoices/data.json'

const statuses: { id: SupplierInvoiceStatus; label: string }[] = [
  { id: 'pending', label: 'Pending Review' },
  { id: 'approved', label: 'Approved' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'revised', label: 'Revised' },
  { id: 'expired', label: 'Expired' },
]

export default function SupplierInvoicesPreview() {
  const [invoices, setInvoices] = useState<SupplierInvoice[]>(invoiceData.invoices as SupplierInvoice[])
  const [selectedInvoice, setSelectedInvoice] = useState<SupplierInvoice | null>(null)

  const handleViewInvoice = (id: string) => {
    const invoice = invoices.find(inv => inv.id === id)
    if (invoice) {
      setSelectedInvoice(invoice)
    }
  }

  const handleApproveInvoice = (id: string, notes?: string) => {
    setInvoices(prev => prev.map(inv =>
      inv.id === id
        ? {
            ...inv,
            status: 'approved' as SupplierInvoiceStatus,
            reviewedAt: new Date().toISOString(),
            reviewedByUserId: 'user-1',
            reviewedByUserName: 'Demo User',
            reviewNotes: notes || null,
          }
        : inv
    ))
    setSelectedInvoice(null)
  }

  const handleRejectForRevision = (id: string, notes: string) => {
    setInvoices(prev => prev.map(inv =>
      inv.id === id
        ? {
            ...inv,
            status: 'rejected' as SupplierInvoiceStatus,
            reviewedAt: new Date().toISOString(),
            reviewedByUserId: 'user-1',
            reviewedByUserName: 'Demo User',
            reviewNotes: notes,
          }
        : inv
    ))
    setSelectedInvoice(null)
    console.log('Revision requested for invoice:', id, 'Notes:', notes)
  }

  const handleRejectFinal = (id: string, notes: string) => {
    setInvoices(prev => prev.map(inv =>
      inv.id === id
        ? {
            ...inv,
            status: 'rejected' as SupplierInvoiceStatus,
            reviewedAt: new Date().toISOString(),
            reviewedByUserId: 'user-1',
            reviewedByUserName: 'Demo User',
            reviewNotes: notes,
          }
        : inv
    ))
    setSelectedInvoice(null)
  }

  return (
    <>
      <SupplierInvoicesView
        invoices={invoices}
        statuses={statuses}
        onViewInvoice={handleViewInvoice}
        onViewPurchaseOrder={(poId) => console.log('View PO:', poId)}
        onApproveInvoice={handleApproveInvoice}
      />

      {selectedInvoice && (
        <SupplierInvoiceReview
          invoice={selectedInvoice}
          purchaseOrder={{
            poNumber: selectedInvoice.poNumber,
            supplierName: selectedInvoice.supplierName,
            orderDate: selectedInvoice.createdAt,
            status: 'ordered',
          }}
          onClose={() => setSelectedInvoice(null)}
          onApprove={(notes) => handleApproveInvoice(selectedInvoice.id, notes || undefined)}
          onRejectForRevision={(notes) => handleRejectForRevision(selectedInvoice.id, notes)}
          onRejectFinal={(notes) => handleRejectFinal(selectedInvoice.id, notes)}
          onViewPriceHistory={(lineItemId) => console.log('View price history:', lineItemId)}
        />
      )}
    </>
  )
}
