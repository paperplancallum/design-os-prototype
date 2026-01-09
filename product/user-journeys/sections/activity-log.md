# Activity Log User Journeys

## Overview
The Activity Log provides an audit trail of all changes across the system, showing who changed what and when.

---

## Journeys

### J1: Filter Activity
**Goal**: Find specific types of changes
**Preconditions**: Activity exists in system
**Steps**:
1. Navigate to Activity Log
2. Apply filters:
   - Entity type (PO, Product, Supplier, etc.)
   - Action type (Created, Updated, Deleted)
   - User (who made the change)
   - Date range
3. Use search to find by entity name
4. View filtered results
**Expected Result**: User sees filtered activity list
**Affects**: None (read-only)

---

### J2: View Field Changes
**Goal**: See what specific fields changed
**Preconditions**: Activity entry exists
**Steps**:
1. Navigate to Activity Log
2. Find activity entry
3. Click row to expand
4. View field-level changes:
   - Field name
   - Old value
   - New value
   - Change timestamp
5. Click entity link to navigate to record
**Expected Result**: User sees detailed change information
**Affects**: None (read-only)
