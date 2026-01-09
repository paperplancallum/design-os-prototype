# Dashboard User Journeys

## Overview
The Dashboard provides a real-time overview of business health, urgent actions, and upcoming operations.

---

## Journeys

### J1: View Business Pulse
**Goal**: Quickly assess overall business health
**Preconditions**: User is logged in
**Steps**:
1. Navigate to Dashboard (default landing page)
2. View Pulse Check indicator (All Clear / Needs Attention)
3. Review Key Metrics strip (Open POs, In Transit, Arriving, Owed)
4. Scan Health Cards for Inventory and Cash Flow status
**Expected Result**: User understands current business state at a glance
**Affects**: None (read-only)

---

### J2: Address Action Item
**Goal**: Respond to an urgent task from the action list
**Preconditions**: Action items exist in the system
**Steps**:
1. View Dashboard
2. Locate "Action Needed" section
3. Identify priority item (Critical/High/Medium badge)
4. Click action item row
5. System navigates to relevant section (PO, Transfer, etc.)
6. Complete required action
**Expected Result**: User redirected to resolve the specific issue
**Affects**: Depends on action type (POs, Transfers, Invoices, etc.)

---

### J3: Use Quick Action
**Goal**: Quickly start a common task without navigating
**Preconditions**: User is on Dashboard
**Steps**:
1. View Dashboard
2. Locate Quick Actions section
3. Click desired action button:
   - "New PO" → Opens PO creation
   - "Transfer" → Opens Transfer form
   - "Inspection" → Opens Inspection scheduler
   - "Payment" → Opens Payment recorder
4. Complete the action in opened form/modal
**Expected Result**: User completes common task with minimal navigation
**Affects**: Creates entity in respective section
