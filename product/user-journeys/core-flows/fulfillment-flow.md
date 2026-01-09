# Fulfillment Flow

The end-to-end journey from warehouse inventory to Amazon FBA receiving.

```
Inventory → Transfer → Shipping Agent → Tracking → Amazon Receiving
```

---

## Overview

This flow covers the complete fulfillment lifecycle:
1. View inventory and identify stock to transfer
2. Create transfer with batches and quantities
3. Assign shipping agent and collect documents
4. Track shipment progress
5. Monitor Amazon receiving and reconcile

---

## Flow Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Inventory  │────▶│  Transfers  │────▶│  Shipping   │
│ Select Stock│     │Create Xfer  │     │   Agent     │
└─────────────┘     └──────┬──────┘     └──────┬──────┘
                           │                    │
                    ┌──────┘                    │
                    ▼                           ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Amazon    │◀────│  Tracking   │◀────│  Documents  │
│  Receiving  │     │   Updates   │     │   Upload    │
└─────────────┘     └─────────────┘     └─────────────┘
```

---

## Journey Sequence

### Step 1: View Inventory
**Section**: Inventory
**Journey**: `inventory-view`

1. Navigate to Inventory
2. Select "Product" tab for by-product view
3. Search or filter by brand
4. Identify products with sufficient warehouse stock
5. **Result**: Stock levels visible, ready for selection

---

### Step 2: Select Stock for Transfer
**Section**: Inventory
**Journey**: `inventory-multi-select`

1. In Inventory table, check boxes for items to transfer
2. Transfer bar appears at bottom
3. Review selected quantities
4. Click "Initiate Transfer"
5. **Result**: Transfer form opens with pre-selected items

---

### Step 3: Create Transfer
**Section**: Transfers
**Journey**: `transfer-create`

1. In Transfer form:
   - Source location pre-filled (or select)
   - Select destination type (Amazon FBA/AWD)
   - Select destination location
   - Review/adjust line item quantities
2. Add shipping details:
   - Carrier name
   - Shipping method
   - Incoterms
3. Add tracking numbers
4. Enter cost estimates (freight, duties, etc.)
5. Submit transfer
6. **Result**: Transfer created with status "pending"

---

### Step 4: Assign Shipping Agent
**Section**: Transfers
**Journey**: `transfer-assign-agent`

1. Open transfer detail panel
2. In Shipping section, click "Assign Agent"
3. Select shipping agent from dropdown
4. Optionally send document request via magic link
5. **Result**: Agent assigned, ready for document collection

---

### Step 5: Collect Documents
**Section**: Transfers
**Journey**: `transfer-documents`

**Option A - Manual Upload**:
1. Open transfer detail panel
2. Click "Upload Document"
3. Select document type (BOL, Customs, Packing List)
4. Upload file
5. **Result**: Document attached to transfer

**Option B - Magic Link**:
1. Send magic link to shipping agent
2. Agent uploads documents via external form
3. Documents auto-attach to transfer
4. **Result**: Documents collected without login

---

### Step 6: Update Tracking
**Section**: Transfers
**Journey**: `transfer-tracking`

1. Open transfer detail panel
2. Add/update tracking numbers
3. Update status as shipment progresses:
   - Pending → In Transit → Arrived → Received
4. **Result**: Tracking information current

---

### Step 7: Monitor Amazon Receiving
**Section**: Transfers (or Inventory → Amazon tab)
**Journey**: `transfer-amazon-receiving`

1. For Amazon-destination transfers:
2. View receiving status:
   - Check-in → Receiving → Received → Closed
3. Monitor quantity received vs expected
4. Flag discrepancies if any
5. **Result**: Receiving status tracked

---

### Step 8: Reconcile Inventory
**Section**: Inventory → Amazon tab
**Journey**: `inventory-amazon-reconcile`

1. Navigate to Inventory → Amazon tab
2. View synced Amazon inventory
3. Compare Amazon quantities to expected
4. Map any unmatched ASINs to internal SKUs
5. Review discrepancy flags
6. **Result**: Amazon inventory reconciled

---

## Completion Criteria

The fulfillment flow is complete when:
- [ ] Stock selected from warehouse
- [ ] Transfer created with destination
- [ ] Shipping agent assigned (if using)
- [ ] Documents collected (BOL, customs)
- [ ] Tracking numbers added
- [ ] Amazon receiving confirmed
- [ ] Quantities reconciled

---

## Cross-Section Data

| Created In | Used In |
|------------|---------|
| Inventory | Transfers (source stock) |
| Transfers | Documents, Activity Log |
| Locations | Transfers (source/destination) |
| Shipping Agents | Transfers (carrier assignment) |
