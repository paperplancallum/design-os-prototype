# Procurement Flow

The end-to-end journey from onboarding a supplier to paying for goods.

```
Supplier → Product → Purchase Order → Inspection → Invoice → Payment
```

---

## Overview

This flow covers the complete procurement lifecycle:
1. Add a new supplier (auto-creates factory location)
2. Add products linked to the supplier
3. Create and send a purchase order
4. Schedule and complete pre-shipment inspection
5. Review and approve supplier invoice
6. Record payments against milestones

---

## Flow Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Suppliers  │────▶│   Catalog   │────▶│  Purchase   │
│ Add Supplier│     │ Add Product │     │   Orders    │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                    ┌──────────────────────────┘
                    ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│ Inspections │◀────│   Review    │────▶│  Invoices   │
│ Schedule QC │     │   Invoice   │     │   Record    │
└─────────────┘     └─────────────┘     │   Payment   │
                                        └─────────────┘
```

---

## Journey Sequence

### Step 1: Add Supplier
**Section**: Suppliers
**Journey**: `supplier-create`

1. Navigate to Suppliers
2. Click "Add Supplier"
3. Fill company name, country, contact details
4. Select payment terms template
5. Submit → Factory location auto-created
6. **Result**: Supplier ready for product linking

---

### Step 2: Add Product
**Section**: Catalog
**Journey**: `product-create`

1. Navigate to Catalog
2. Click "Add Product"
3. Fill SKU, name, unit cost
4. Select supplier from dropdown
5. Add Amazon identifiers (ASIN, FNSKU)
6. Submit
7. **Result**: Product linked to supplier, ready for ordering

---

### Step 3: Create Purchase Order
**Section**: Purchase Orders
**Journey**: `po-create`

1. Navigate to Purchase Orders
2. Click "Add PO"
3. Select supplier (filters products)
4. Add line items with quantities
5. Set expected delivery date
6. Submit as draft
7. **Result**: PO created with status "draft"

---

### Step 4: Send to Supplier
**Section**: Purchase Orders
**Journey**: `po-send`

1. Open PO detail panel
2. Review line items and totals
3. Click "Send to Supplier"
4. Confirm send action
5. **Result**: PO status changes to "sent", supplier notified

---

### Step 5: Request Supplier Invoice
**Section**: Purchase Orders
**Journey**: `po-request-invoice`

1. Open PO detail panel
2. Click "Request Invoice" in Invoice section
3. Enter recipient email (optional custom message)
4. Send magic link
5. **Result**: Magic link sent, invoice status "pending-submission"

---

### Step 6: Schedule Inspection
**Section**: Purchase Orders → Inspections
**Journey**: `inspection-schedule`

1. Open PO detail panel
2. In Inspection section, click "Schedule Inspection"
3. Select inspection agent from dropdown
4. Pick inspection date (shows agent availability)
5. Add notes for inspector
6. Submit
7. **Result**: Inspection scheduled, linked to PO

---

### Step 7: Review Supplier Invoice
**Section**: Supplier Invoices
**Journey**: `supplier-invoice-review`

**Precondition**: Supplier has submitted prices via magic link

1. Navigate to Supplier Invoices
2. Filter to "Pending Review"
3. Click invoice row to open review panel
4. Compare quoted vs actual prices per line item
5. Review any additional costs
6. Choose action:
   - **Approve**: Updates PO prices, creates cost records
   - **Reject for Revision**: Sends new magic link
   - **Reject Final**: Closes invoice
7. **Result**: Invoice processed, PO updated if approved

---

### Step 8: Create Product Invoice
**Section**: Invoices & Payments
**Journey**: `invoice-create`

**Precondition**: PO confirmed (status = "confirmed")

1. Open PO detail panel
2. Click "Create Invoice" (enabled after confirmation)
3. Invoice auto-populates from PO total and payment terms
4. **Result**: Invoice created with payment milestones

---

### Step 9: Record Payment
**Section**: Invoices & Payments
**Journey**: `payment-record`

1. Navigate to Invoices & Payments
2. Find invoice with triggered milestone
3. Click payment row → "Record Payment"
4. Enter amount (≤ milestone amount)
5. Select payment method
6. Add reference number
7. Attach payment proof (optional)
8. Submit
9. **Result**: Payment recorded, milestone marked paid

---

## Completion Criteria

The procurement flow is complete when:
- [ ] Supplier exists with factory location
- [ ] Product exists linked to supplier
- [ ] PO created and sent
- [ ] Inspection completed (if required)
- [ ] Supplier invoice approved
- [ ] All payment milestones recorded

---

## Cross-Section Data

| Created In | Used In |
|------------|---------|
| Suppliers | Catalog (product linking), Purchase Orders |
| Catalog | Purchase Orders (line items) |
| Purchase Orders | Inspections, Supplier Invoices, Invoices |
| Locations (factory) | Suppliers, Transfers |
