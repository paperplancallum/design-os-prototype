# Inventory Intelligence User Journeys

## Overview
The Inventory Intelligence section provides AI-driven inventory planning with forecasting, safety stock rules, and actionable replenishment suggestions.

---

## Journeys

### J1: Review Suggestions Dashboard
**Goal**: Get overview of replenishment needs
**Preconditions**: Products, forecasts, and safety stock configured
**Steps**:
1. Navigate to Inventory Intelligence
2. View Dashboard tab (default)
3. Review summary cards:
   - Products needing attention
   - Critical stockout risks
   - Pending transfer suggestions
   - Pending PO suggestions
4. Scan top urgent items
5. Click item to jump to detail
**Expected Result**: User understands immediate replenishment priorities
**Affects**: None (read-only overview)

---

### J2: Accept Transfer Suggestion
**Goal**: Create a transfer from an AI suggestion
**Preconditions**: Transfer suggestion exists
**Steps**:
1. Navigate to Inventory Intelligence → Suggestions
2. Filter to show Transfer Suggestions
3. Find suggestion (check urgency badge)
4. Expand row to review:
   - Reasoning breakdown
   - Timeline visualization
   - Route and transit time
5. Optionally adjust quantity
6. Click "Accept"
7. Confirm action
**Expected Result**: Draft transfer created with suggested details
**Affects**: Transfers section has new draft

---

### J3: Accept PO Suggestion
**Goal**: Create a purchase order from an AI suggestion
**Preconditions**: PO suggestion exists
**Steps**:
1. Navigate to Inventory Intelligence → Suggestions
2. Filter to show PO Suggestions
3. Find suggestion (check urgency badge)
4. Expand row to review:
   - PO timeline with stockout gap
   - Supplier lead time
   - Current stock levels
5. Optionally adjust quantity
6. Click "Accept"
7. Confirm action
**Expected Result**: Draft PO created with suggested products
**Affects**: Purchase Orders section has new draft

---

### J4: Dismiss or Snooze Suggestion
**Goal**: Remove irrelevant suggestion from queue
**Preconditions**: Suggestion exists
**Steps**:
1. Navigate to Suggestions tab
2. Find suggestion to dismiss
3. Click row menu:
   - "Dismiss" → Removes permanently
   - "Snooze" → Opens duration picker
4. For snooze: Select 1/3/7 days
5. Confirm action
**Expected Result**: Suggestion removed from active list
**Affects**: May reappear later if conditions persist (for snoozed)
