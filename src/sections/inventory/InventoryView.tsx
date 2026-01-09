import { useState, useCallback } from 'react'
import inventoryData from '@/../product/sections/inventory/data.json'
import transfersData from '@/../product/sections/transfers/data.json'
import { InventoryView } from './components/InventoryView'
import { TransferForm } from '../transfers/components/TransferForm'
import type { Stock, AmazonInventoryItem, AmazonInventorySummary, Brand } from '@/../product/sections/inventory/types'
import type {
  Location,
  ShippingMethodOption,
  LocationTypeOption,
  AvailableStock,
  InitialTransferLineItem,
  TransferFormData,
} from '@/../product/sections/transfers/types'

export default function InventoryViewPreview() {
  const [showTransferForm, setShowTransferForm] = useState(false)
  const [transferLineItems, setTransferLineItems] = useState<InitialTransferLineItem[]>([])
  const [transferSourceLocationId, setTransferSourceLocationId] = useState<string>('')
  const [showMultiLocationDialog, setShowMultiLocationDialog] = useState(false)
  const [pendingTransferGroups, setPendingTransferGroups] = useState<InitialTransferLineItem[][]>([])
  const [locations, setLocations] = useState<Location[]>(transfersData.locations as Location[])

  const stock = inventoryData.stock as Stock[]
  const amazonInventory = (inventoryData.amazonInventory ?? []) as AmazonInventoryItem[]
  const amazonSummary = inventoryData.amazonSummary as AmazonInventorySummary | undefined
  const brands = (inventoryData.brands ?? []) as Brand[]
  const shippingMethods = transfersData.shippingMethods as ShippingMethodOption[]
  const locationTypes = transfersData.locationTypes as LocationTypeOption[]

  // Convert Stock to AvailableStock format for TransferForm's stock selector
  const availableStock: AvailableStock[] = stock.map(s => ({
    id: s.id,
    batchId: s.batchId,
    sku: s.sku,
    productName: s.productName,
    locationId: s.locationId,
    locationName: s.locationName,
    availableQuantity: s.availableQuantity,
    unitCost: s.unitCost,
    poNumber: s.poNumber,
    supplierName: s.supplierName,
  }))

  const handleInitiateTransfer = useCallback((stockIds: string[]) => {
    const selectedStock = stock.filter(s => stockIds.includes(s.id))

    // Group by location
    const stockByLocation = new Map<string, Stock[]>()
    for (const s of selectedStock) {
      const existing = stockByLocation.get(s.locationId) || []
      existing.push(s)
      stockByLocation.set(s.locationId, existing)
    }

    // Convert each group to InitialTransferLineItem format
    const locationGroups: InitialTransferLineItem[][] = []
    stockByLocation.forEach((stocks) => {
      const group = stocks.map(s => ({
        stockId: s.id,
        batchId: s.batchId,
        sku: s.sku,
        productName: s.productName,
        availableQuantity: s.availableQuantity,
        unitCost: s.unitCost,
        sourceLocationId: s.locationId,
        sourceLocationName: s.locationName,
      }))
      locationGroups.push(group)
    })

    if (locationGroups.length === 1) {
      // Single location - open form directly
      setTransferLineItems(locationGroups[0])
      setTransferSourceLocationId(locationGroups[0][0].sourceLocationId)
      setShowTransferForm(true)
    } else {
      // Multiple locations - show confirmation dialog
      setPendingTransferGroups(locationGroups)
      setShowMultiLocationDialog(true)
    }
  }, [stock])

  const handleStartFirstTransfer = () => {
    if (pendingTransferGroups.length > 0) {
      const firstGroup = pendingTransferGroups[0]
      setTransferLineItems(firstGroup)
      setTransferSourceLocationId(firstGroup[0].sourceLocationId)
      setShowMultiLocationDialog(false)
      setShowTransferForm(true)
    }
  }

  const handleCancelMultiLocation = () => {
    setPendingTransferGroups([])
    setShowMultiLocationDialog(false)
  }

  const handleTransferFormClose = () => {
    setShowTransferForm(false)
    setTransferLineItems([])
    setTransferSourceLocationId('')

    // If there are more transfers pending, show the next one
    if (pendingTransferGroups.length > 1) {
      const remaining = pendingTransferGroups.slice(1)
      setPendingTransferGroups(remaining)
      // Show next transfer after a brief delay
      setTimeout(() => {
        setTransferLineItems(remaining[0])
        setTransferSourceLocationId(remaining[0][0].sourceLocationId)
        setShowTransferForm(true)
      }, 300)
    } else {
      setPendingTransferGroups([])
    }
  }

  const handleTransferSubmit = (data: TransferFormData) => {
    console.log('Transfer created:', data)
    handleTransferFormClose()
  }

  const handleLocationCreated = (newLocation: Location) => {
    setLocations(prev => [...prev, newLocation])
    console.log('New location created:', newLocation)
  }

  return (
    <>
      <InventoryView
        batches={[]}
        stock={stock}
        stockLedgerEntries={[]}
        pipelineStages={[]}
        amazonReconciliation={[]}
        amazonInventory={amazonInventory}
        amazonSummary={amazonSummary}
        brands={brands}
        onInitiateTransfer={handleInitiateTransfer}
        onViewStockHistory={(batchId) => console.log('View stock history for batch:', batchId)}
        onSyncAmazonInventory={() => console.log('Syncing Amazon inventory...')}
        onMapSku={(amazonSku, internalSkuId) => console.log('Mapping SKU:', amazonSku, 'to', internalSkuId)}
        onUnmapSku={(amazonSku) => console.log('Unmapping SKU:', amazonSku)}
        onViewAmazonItem={(asin) => window.open(`https://www.amazon.com/dp/${asin}`, '_blank')}
      />

      {/* Transfer Form Modal */}
      <TransferForm
        isOpen={showTransferForm}
        locations={locations}
        availableStock={availableStock}
        shippingMethods={shippingMethods}
        initialLineItems={transferLineItems}
        initialSourceLocationId={transferSourceLocationId}
        onSubmit={handleTransferSubmit}
        onCancel={handleTransferFormClose}
        onClose={handleTransferFormClose}
        locationTypes={locationTypes}
        onLocationCreated={handleLocationCreated}
      />

      {/* Multi-Location Confirmation Dialog */}
      {showMultiLocationDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50" onClick={handleCancelMultiLocation} />

          {/* Dialog */}
          <div className="relative bg-white dark:bg-slate-800 rounded-xl shadow-xl max-w-md w-full mx-4 p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              Create Multiple Transfers?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              You've selected stock from {pendingTransferGroups.length} different locations.
              This will create {pendingTransferGroups.length} separate transfers:
            </p>

            <ul className="space-y-2 mb-6">
              {pendingTransferGroups.map((group, index) => (
                <li key={index} className="flex items-center gap-2 text-sm">
                  <span className="text-indigo-500">•</span>
                  <span className="font-medium text-slate-900 dark:text-white">
                    {group[0].sourceLocationName}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    → ? ({group.length} item{group.length !== 1 ? 's' : ''})
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex justify-end gap-3">
              <button
                onClick={handleCancelMultiLocation}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleStartFirstTransfer}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Continue with First
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
