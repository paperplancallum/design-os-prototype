import { useState } from 'react'
import data from '@/../product/sections/inbox/data.json'
import { InboxView } from './components/InboxView'
import type { InboxMessage, InboxSummary } from '@/../product/sections/inbox/types'
import type { Supplier, POStatusOption } from '@/../product/sections/purchase-orders/types'

export default function InboxPreview() {
  const [messages, setMessages] = useState<InboxMessage[]>(data.inboxMessages as InboxMessage[])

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

  // Calculate summary from current state (exclude internal notes - they belong in entity views)
  const externalMessages = messages.filter(m => m.direction !== 'note')
  const summary: InboxSummary = {
    totalMessages: externalMessages.length,
    unreadCount: externalMessages.filter(m => !m.isRead).length,
    awaitingReply: externalMessages.filter(m => m.direction === 'inbound' && !m.isRead).length,
  }

  return (
    <InboxView
      messages={messages}
      summary={summary}
      suppliers={data.suppliers as Supplier[]}
      poStatuses={data.poStatuses as POStatusOption[]}
      onViewPO={(poId) => console.log('View PO:', poId)}
      onViewTransfer={(transferId) => console.log('View Transfer:', transferId)}
      onMarkRead={handleMarkRead}
      onMarkUnread={handleMarkUnread}
    />
  )
}
