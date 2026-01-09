import { useState, useEffect } from 'react'
import data from '@/../product/sections/transfers/data.json'
import amazonShipmentsData from '@/../product/sections/transfers/amazon-shipments-data.json'
import { TransfersView } from './components/TransfersView'
import { TransferDetail } from './components/TransferDetail'
import { TransferForm } from './components/TransferForm'
import { ShippingAgentDetail } from './components/ShippingAgentDetail'
import { ShippingAgentForm } from './components/ShippingAgentForm'
import type {
  Transfer,
  Location,
  TransferStatusOption,
  ShippingMethodOption,
  AvailableStock,
  ShippingAgent,
  ShippingServiceOption,
  ShippingAgentFormData,
  AmazonShipment,
} from '@/../product/sections/transfers/types'

interface TransfersViewPreviewProps {
  initialSelectedId?: string | null
  onClearSelection?: () => void
}

export default function TransfersViewPreview({
  initialSelectedId,
  onClearSelection,
}: TransfersViewPreviewProps) {
  // Transfer state
  const [selectedTransferId, setSelectedTransferId] = useState<string | null>(initialSelectedId || null)

  // Sync with external selection (e.g., from Inbox navigation)
  useEffect(() => {
    if (initialSelectedId) {
      setSelectedTransferId(initialSelectedId)
    }
  }, [initialSelectedId])
  const [showNewTransfer, setShowNewTransfer] = useState(false)

  // Shipping agent state
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null)
  const [showAgentForm, setShowAgentForm] = useState(false)
  const [editingAgent, setEditingAgent] = useState<ShippingAgent | undefined>(undefined)

  const selectedTransfer = selectedTransferId
    ? (data.transfers as Transfer[]).find(t => t.id === selectedTransferId)
    : null

  const selectedAgent = selectedAgentId
    ? (data.shippingAgents as ShippingAgent[]).find(a => a.id === selectedAgentId)
    : null

  return (
    <>
      <TransfersView
        transfers={data.transfers as Transfer[]}
        locations={data.locations as Location[]}
        transferStatuses={data.transferStatuses as TransferStatusOption[]}
        shippingMethods={data.shippingMethods as ShippingMethodOption[]}
        shippingAgents={data.shippingAgents as ShippingAgent[]}
        shippingServices={data.shippingServices as ShippingServiceOption[]}
        amazonShipments={amazonShipmentsData.shipments as AmazonShipment[]}
        onViewTransfer={(id) => setSelectedTransferId(id)}
        onEditTransfer={(id) => console.log('Edit transfer:', id)}
        onDeleteTransfer={(id) => console.log('Delete transfer:', id)}
        onCreateTransfer={() => setShowNewTransfer(true)}
        onUpdateStatus={(id, status) => console.log('Update status:', id, status)}
        onManageLocations={() => console.log('Navigate to Locations section')}
        onViewAgent={(id) => setSelectedAgentId(id)}
        onEditAgent={(id) => {
          const agent = (data.shippingAgents as ShippingAgent[]).find(a => a.id === id)
          setEditingAgent(agent)
          setShowAgentForm(true)
        }}
        onDeleteAgent={(id) => console.log('Delete agent:', id)}
        onCreateAgent={() => {
          setEditingAgent(undefined)
          setShowAgentForm(true)
        }}
        onToggleAgentActive={(id) => console.log('Toggle agent active:', id)}
        onRefreshAmazonShipment={(id) => console.log('Refresh Amazon shipment:', id)}
        onViewAmazonShipmentDetails={(id) => console.log('View Amazon shipment:', id)}
        onLinkAmazonToTransfer={(id) => console.log('Link to transfer:', id)}
      />

      {selectedTransfer && (
        <TransferDetail
          transfer={selectedTransfer}
          locations={data.locations as Location[]}
          onClose={() => {
            setSelectedTransferId(null)
            onClearSelection?.()
          }}
          onEdit={() => console.log('Edit transfer:', selectedTransfer.id)}
          onUpdateStatus={(status) => console.log('Update status:', status)}
          onUpdateAmazonReceiving={(update) => console.log('Update Amazon receiving:', update)}
        />
      )}

      {showNewTransfer && (
        <TransferForm
          locations={data.locations as Location[]}
          availableStock={data.availableStock as AvailableStock[]}
          shippingMethods={data.shippingMethods as ShippingMethodOption[]}
          onCancel={() => setShowNewTransfer(false)}
          onSubmit={(formData) => {
            console.log('Create transfer:', formData)
            setShowNewTransfer(false)
          }}
        />
      )}

      {/* Shipping Agent Detail */}
      {selectedAgent && (
        <ShippingAgentDetail
          agent={selectedAgent}
          onClose={() => setSelectedAgentId(null)}
          onEdit={() => {
            setEditingAgent(selectedAgent)
            setSelectedAgentId(null)
            setShowAgentForm(true)
          }}
          onSendMessage={(agentId, content, attachments) => {
            console.log('Send message to agent:', agentId, content, attachments)
          }}
          onAddNote={(agentId, content) => {
            console.log('Add note for agent:', agentId, content)
          }}
        />
      )}

      {/* Shipping Agent Form */}
      {showAgentForm && (
        <ShippingAgentForm
          agent={editingAgent}
          shippingServices={data.shippingServices as ShippingServiceOption[]}
          isOpen={showAgentForm}
          onCancel={() => {
            setShowAgentForm(false)
            setEditingAgent(undefined)
          }}
          onSubmit={(formData: ShippingAgentFormData) => {
            console.log(editingAgent ? 'Update agent:' : 'Create agent:', formData)
            setShowAgentForm(false)
            setEditingAgent(undefined)
          }}
        />
      )}
    </>
  )
}
