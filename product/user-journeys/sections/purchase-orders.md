# Purchase Orders User Journeys

## Overview
The Purchase Orders section manages orders placed with suppliers, including line items, inspections, invoicing, and supplier communication.

---

## Journeys

### J1: Create Purchase Order
**Goal**: Create a new PO with supplier and line items
**Preconditions**: Supplier exists, products exist
**Steps**:
1. Navigate to Purchase Orders
2. Click "Add PO" button
3. Select supplier from dropdown
4. Add line items:
   - Click "Add Line Item"
   - Select product (filtered by supplier)
   - Enter quantity
   - Confirm unit price
   - Repeat for additional items
5. Set expected delivery date
6. Add notes (optional)
7. Click "Create PO"
**Expected Result**: PO created with status "draft"
**Affects**: Line Items view aggregates all items

---

### J2: Send PO to Supplier
**Goal**: Transmit PO to supplier for confirmation
**Preconditions**: PO exists in draft status
**Steps**:
1. Navigate to Purchase Orders
2. Click PO row to open detail panel
3. Review line items and totals
4. Click "Send to Supplier" button
5. Confirm action in dialog
**Expected Result**: PO status changes to "sent"
**Affects**: Supplier receives notification, PO locked for editing

---

### J3: Schedule Inspection
**Goal**: Arrange pre-shipment QC inspection
**Preconditions**: PO exists, inspection agents configured
**Steps**:
1. Open PO detail panel
2. Locate Inspection section
3. Click "Schedule Inspection"
4. In modal:
   - Select inspection agent (shows rate, specialties)
   - Pick inspection date (min: tomorrow)
   - Add notes for inspector
5. Click "Schedule"
**Expected Result**: Inspection created and linked to PO
**Affects**: Inspections section shows new inspection

---

### J4: Request Supplier Invoice
**Goal**: Get actual pricing from supplier via magic link
**Preconditions**: PO sent to supplier
**Steps**:
1. Open PO detail panel
2. Locate Invoice section
3. Click "Request Invoice"
4. Enter supplier email address
5. Add optional message
6. Click "Send"
**Expected Result**: Magic link sent, invoice status "pending-submission"
**Affects**: Supplier Invoices will receive submission

---

### J5: Generate PO PDF
**Goal**: Create downloadable PO document
**Preconditions**: PO exists
**Steps**:
1. Open PO detail panel
2. Click "Generate PDF" in Document History section
3. Wait for PDF generation
4. Click "Download" on generated document
**Expected Result**: PDF downloaded with PO details snapshot
**Affects**: Documents section shows new document
