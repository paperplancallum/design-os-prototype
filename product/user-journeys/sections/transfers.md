# Transfers User Journeys

## Overview
The Transfers section tracks physical movement of inventory between locations, including carrier management, document collection, and Amazon receiving status.

---

## Journeys

### J1: Create Transfer
**Goal**: Move inventory from one location to another
**Preconditions**: Source location has stock, destination location exists
**Steps**:
1. Navigate to Transfers
2. Click "Add Transfer" button
3. In Transfer Form:
   - Select source location
   - Select destination type (Warehouse/3PL/Amazon)
   - Select destination location
4. Add line items:
   - Select batch/stock from source
   - Enter quantity to transfer
   - Repeat for additional items
5. Add shipping details:
   - Carrier name
   - Shipping method
   - Incoterms
6. Add tracking number(s)
7. Enter cost estimates
8. Click "Create Transfer"
**Expected Result**: Transfer created with status "pending"
**Affects**: Inventory reserved at source location

---

### J2: Add Tracking Information
**Goal**: Update shipment tracking details
**Preconditions**: Transfer exists
**Steps**:
1. Navigate to Transfers
2. Click transfer row to open detail panel
3. In Tracking section:
   - Click "Add Tracking Number"
   - Enter tracking number
   - Select carrier (if different)
4. Add additional tracking numbers if needed
5. Save changes
**Expected Result**: Tracking numbers associated with transfer
**Affects**: Enables shipment tracking

---

### J3: Upload Documents
**Goal**: Attach shipping documents to transfer
**Preconditions**: Transfer exists
**Steps**:
1. Open transfer detail panel
2. In Documents section, click "Upload"
3. Select document type:
   - Bill of Lading (BOL)
   - Customs Declaration
   - Packing List
   - Proof of Delivery
4. Select file to upload
5. Confirm upload
**Expected Result**: Document attached to transfer
**Affects**: Documents section shows new file

---

### J4: Monitor Amazon Receiving
**Goal**: Track check-in progress for Amazon destinations
**Preconditions**: Transfer to Amazon FBA/AWD exists
**Steps**:
1. Open transfer detail panel (Amazon destination)
2. View Amazon Receiving section
3. Monitor status progression:
   - Check-in → Receiving → Received → Closed
4. Review quantity received vs expected
5. Note any discrepancies flagged
**Expected Result**: User tracks receiving progress
**Affects**: Inventory updated when receiving completes
