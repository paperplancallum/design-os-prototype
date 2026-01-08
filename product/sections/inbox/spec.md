# Inbox Specification

## Overview

A centralized inbox that aggregates all messages across all Purchase Orders. Users can view supplier communications, internal notes, and sent messages in one place. Provides quick filtering, search, and navigation to the source PO.

## User Flows

- View all messages across all POs in reverse chronological order
- Filter by message type (All, From Supplier, Sent, Notes)
- Filter by supplier
- Filter by PO status (to focus on active orders)
- Search by PO#, supplier name, or message content
- Click message row to expand and read full content
- Click PO# to navigate to that PO's detail view
- Mark messages as read/unread

## UI Requirements

- Summary cards showing: Total Messages, Unread, Awaiting Reply
- Search bar with message type and supplier filter dropdowns
- Message list with expandable rows
- Each row shows: read indicator, sender, PO#, preview, date, attachment icon
- Visual distinction for inbound (supplier), outbound (sent), and notes
- Unread messages shown with bold text and filled dot indicator
- Expand row on click to show full message content and attachments
- Empty state when no messages match filters

## Message Types

- **Inbound**: Messages received from suppliers (show supplier name)
- **Outbound**: Messages sent to suppliers (show "You" as sender)
- **Note**: Internal notes logged by team (amber styling)

## Configuration

- shell: true
