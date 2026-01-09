import { useState } from 'react'
import data from '@/../product/sections/inbox/data.json'
import { InboxView } from './components/InboxView'
import type { InboxMessage, InboxSummary } from '@/../product/sections/inbox/types'
import type { Supplier, POStatusOption } from '@/../product/sections/purchase-orders/types'

interface InboxPreviewProps {
  onNavigateToPO?: (poId: string) => void
  onNavigateToTransfer?: (transferId: string) => void
}

export default function InboxPreview({
  onNavigateToPO,
  onNavigateToTransfer,
}: InboxPreviewProps) {
  // Initialize messages with isCleared: false for any that don't have it
  const [messages, setMessages] = useState<InboxMessage[]>(
    (data.inboxMessages as InboxMessage[]).map(msg => ({
      ...msg,
      isCleared: msg.isCleared ?? false,
    }))
  )

  const handleMarkRead = (messageId: string) => {
    setMessages(prev =>
      prev.map(msg =>
        msg.messageId === messageId ? { ...msg, isRead: true } : msg
      )
    )
    console.log('Mark as read:', messageId)
  }

  const handleMarkUnread = (messageId: string) => {
    setMessages(prev =>
      prev.map(msg =>
        msg.messageId === messageId ? { ...msg, isRead: false } : msg
      )
    )
    console.log('Mark as unread:', messageId)
  }

  const handleClearMessage = (messageId: string) => {
    setMessages(prev =>
      prev.map(msg =>
        msg.messageId === messageId ? { ...msg, isCleared: true } : msg
      )
    )
    console.log('Clear message:', messageId)
  }

  // Calculate summary from current state - only inbound messages that haven't been cleared
  const inboxMessages = messages.filter(m => m.direction === 'inbound' && !m.isCleared)
  const summary: InboxSummary = {
    totalMessages: inboxMessages.length,
    unreadCount: inboxMessages.filter(m => !m.isRead).length,
    awaitingReply: inboxMessages.filter(m => !m.isRead).length,
  }

  return (
    <InboxView
      messages={messages}
      summary={summary}
      suppliers={data.suppliers as Supplier[]}
      poStatuses={data.poStatuses as POStatusOption[]}
      onViewPO={(poId) => onNavigateToPO?.(poId)}
      onViewTransfer={(transferId) => onNavigateToTransfer?.(transferId)}
      onMarkRead={handleMarkRead}
      onMarkUnread={handleMarkUnread}
      onClearMessage={handleClearMessage}
    />
  )
}
