# Inbox User Journeys

## Overview
The Inbox aggregates messages from Purchase Orders and Shipping Agents into a centralized view for efficient communication management.

---

## Journeys

### J1: Filter Messages
**Goal**: Find messages from specific sources
**Preconditions**: Messages exist in system
**Steps**:
1. Navigate to Inbox
2. View summary cards (Total, Unread, Awaiting Reply)
3. Apply filters:
   - Source (All, Purchase Orders, Shipping Agents)
   - Message type (Inbound, Sent, Notes)
   - Entity (specific PO or agent)
   - Status (Unread, Read, Awaiting Reply)
4. Use search for text content
5. View filtered message list
**Expected Result**: User sees relevant messages
**Affects**: None (read-only)

---

### J2: Mark Message Read/Unread
**Goal**: Manage message read status
**Preconditions**: Message exists
**Steps**:
1. Navigate to Inbox
2. Find message row
3. Click read/unread toggle icon
4. Or use row menu → "Mark Read" / "Mark Unread"
**Expected Result**: Message status updated
**Affects**: Unread counts updated

---

### J3: View Message Source
**Goal**: Navigate to the entity for a message
**Preconditions**: Message exists
**Steps**:
1. Navigate to Inbox
2. Find message row
3. Click message row to expand
4. View full message content
5. Click "View in PO" or "View Agent"
6. System navigates to source entity
**Expected Result**: User directed to message source
**Affects**: None
