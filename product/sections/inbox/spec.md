# Inbox Specification

## Overview

A centralized inbox that aggregates all messages across **Purchase Orders** and **Shipping Agents**. Users can view supplier communications, logistics partner messages, internal notes, and sent messages in one place. Provides quick filtering, search, and navigation to the source entity.

## User Flows

- View all messages across POs and Shipping Agents in reverse chronological order
- Filter by source type (All, Purchase Orders, Shipping Agents)
- Filter by message type (All, Inbound, Sent, Notes)
- Filter by entity (supplier or shipping agent name)
- Filter by status (to focus on active orders/shipments)
- Search by PO#/Transfer#, entity name, or message content
- Click message row to expand and read full content
- Click entity reference to navigate to PO or Shipping Agent detail view
- Mark messages as read/unread
- Clear message from inbox (soft-delete without removing from source)

## UI Requirements

- Summary cards showing: Total Messages, Unread, Awaiting Reply
- Source filter tabs: All | Purchase Orders | Shipping Agents
- Search bar with message type and entity filter dropdowns
- Message list with expandable rows
- Each row shows:
  - Read indicator (dot)
  - Source icon (package for PO, truck for Shipping Agent)
  - Sender name
  - Entity reference (PO# or Agent name)
  - Message preview
  - Date
  - Attachment icon (if applicable)
- Visual distinction for inbound, outbound, and notes
- Unread messages shown with bold text and filled dot indicator
- Expand row on click to show full message content and attachments
- "Clear" action to remove from inbox without deleting
- Empty state when no messages match filters

## Message Sources

### Purchase Order Messages
- **Inbound**: Messages received from suppliers (show supplier name)
- **Outbound**: Messages sent to suppliers (show "You" as sender)
- **Note**: Internal notes logged by team (amber styling)

### Shipping Agent Messages
- **Inbound**: Messages from freight forwarders and logistics partners
- **Outbound**: Messages sent to shipping agents (show "You" as sender)
- **Note**: Internal notes about shipments/logistics

## Source Type Indicator

Each message row displays an icon indicating the source:
- **Package icon**: Purchase Order message
- **Truck icon**: Shipping Agent message

## Clear from Inbox

Users can clear messages from the inbox without deleting them from the source entity:
- `isCleared` field tracks cleared status
- Cleared messages hidden from default view
- "Show Cleared" toggle to reveal cleared messages
- Can "restore" cleared messages

## Configuration

```yaml
shell: true
```
