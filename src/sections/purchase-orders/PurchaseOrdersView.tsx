import { useState, useEffect } from 'react'
import data from '@/../product/sections/purchase-orders/data.json'
import inspectionsData from '@/../product/sections/inspections/data.json'
import supplierInvoicesData from '@/../product/sections/supplier-invoices/data.json'
import { PurchaseOrdersView } from './components/PurchaseOrdersView'
import { PODetail } from './components/PODetail'
import type { PurchaseOrder, POStatusOption, Supplier } from '@/../product/sections/purchase-orders/types'
import type { InspectionAgent } from '@/../product/sections/inspections/types'
import type { SupplierInvoice } from '@/../product/sections/supplier-invoices/types'

interface PurchaseOrdersViewPreviewProps {
  initialSelectedId?: string | null
  onClearSelection?: () => void
}

export default function PurchaseOrdersViewPreview({
  initialSelectedId,
  onClearSelection,
}: PurchaseOrdersViewPreviewProps) {
  const [selectedPOId, setSelectedPOId] = useState<string | null>(initialSelectedId || null)

  // Sync with external selection (e.g., from Inbox navigation)
  useEffect(() => {
    if (initialSelectedId) {
      setSelectedPOId(initialSelectedId)
    }
  }, [initialSelectedId])

  const purchaseOrders = data.purchaseOrders as PurchaseOrder[]
  const supplierInvoices = supplierInvoicesData.invoices as SupplierInvoice[]

  const selectedPO = selectedPOId
    ? purchaseOrders.find(po => po.id === selectedPOId)
    : null

  // Find the supplier invoice for the selected PO (if any)
  const selectedInvoice = selectedPO?.supplierInvoiceId
    ? supplierInvoices.find(inv => inv.id === selectedPO.supplierInvoiceId)
    : null

  return (
    <>
      <PurchaseOrdersView
        purchaseOrders={purchaseOrders}
        poStatuses={data.poStatuses as POStatusOption[]}
        suppliers={data.suppliers as Supplier[]}
        onViewPO={(id) => setSelectedPOId(id)}
        onEditPO={(id) => console.log('Edit PO:', id)}
        onDeletePO={(id) => console.log('Delete PO:', id)}
        onCreatePO={() => console.log('Create new PO')}
        onDuplicatePO={(id) => console.log('Duplicate PO:', id)}
        onExportPDF={(id) => console.log('Export PDF:', id)}
        onSendToSupplier={(id) => console.log('Send to supplier:', id)}
        onUpdateStatus={(id, newStatus) => console.log('Update status:', id, 'to', newStatus)}
        onScheduleInspection={(id) => console.log('Schedule inspection for PO:', id)}
      />

      {selectedPO && (
        <PODetail
          po={selectedPO}
          agents={inspectionsData.agents as InspectionAgent[]}
          supplierInvoice={selectedInvoice}
          onClose={() => {
            setSelectedPOId(null)
            onClearSelection?.()
          }}
          onEdit={() => console.log('Edit PO:', selectedPO.id)}
          onScheduleInspection={(poId, agentId, date, notes) => {
            const agent = (inspectionsData.agents as InspectionAgent[]).find(a => a.id === agentId)
            console.log('Schedule inspection:')
            console.log('  PO:', poId)
            console.log('  Agent:', agent?.name, `(${agent?.company})`)
            console.log('  Date:', date)
            if (notes) console.log('  Notes:', notes)
          }}
          onMarkInspectionNotNeeded={(poId) => {
            console.log('Mark inspection not needed for PO:', poId)
          }}
          onViewInspection={(inspectionId) => {
            console.log('View inspection:', inspectionId)
          }}
          onSendMessage={(poId, content, attachments) => {
            console.log('Send message for PO:', poId)
            console.log('Content:', content)
            console.log('Attachments:', attachments.map(f => f.name))
          }}
          onAddNote={(poId, content) => {
            console.log('Add note for PO:', poId)
            console.log('Note:', content)
          }}
          onSendInvoiceRequest={(poId) => {
            console.log('Send invoice request for PO:', poId)
          }}
          onApproveInvoice={(invoiceId, notes) => {
            console.log('Approve invoice:', invoiceId)
            if (notes) console.log('Notes:', notes)
          }}
          onRejectInvoiceForRevision={(invoiceId, notes) => {
            console.log('Reject invoice for revision:', invoiceId)
            console.log('Notes:', notes)
          }}
          onRejectInvoiceFinal={(invoiceId, notes) => {
            console.log('Reject invoice final:', invoiceId)
            console.log('Notes:', notes)
          }}
        />
      )}
    </>
  )
}
