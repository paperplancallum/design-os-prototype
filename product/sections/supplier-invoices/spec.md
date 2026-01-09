# Supplier Invoices

## Overview

Supplier Invoices capture price submissions from suppliers via magic link forms. When a Purchase Order is sent to a supplier, they may respond with actual prices that differ from the original quotes. This section provides a review workflow where users can compare submitted prices against original PO prices, approve or reject submissions, and automatically update PO line items upon approval while maintaining a complete revision history.

## Workflow

### 1. Magic Link Generation (from PO)
1. User sends a PO to supplier
2. System generates a magic link for invoice submission
3. Magic link is emailed to supplier (or copied for manual sharing)
4. SupplierInvoice record created with status "pending", linked to magic link

### 2. Supplier Submission (external form)
1. Supplier receives email with magic link
2. Clicks link, sees form with pre-filled PO info
3. Reviews line items: products, SKUs, quantities (read-only)
4. Fills in actual unit price for each line item
5. Adds any additional costs (handling, rush, tooling, etc.)
6. Enters their name, email, and any notes
7. Submits form
8. SupplierInvoice updated with submission data, status remains "pending"

### 3. User Review
1. User navigates to Supplier Invoices section (or notification from PO)
2. Opens pending invoice for review
3. Sees comparison: original prices vs submitted prices per line item
4. Reviews additional costs
5. Reviews total variance (amount and percentage)
6. Makes decision:
   - **Approve**: Prices are acceptable, proceed to update PO
   - **Reject for Revision**: Request supplier to revise and resubmit
   - **Reject Final**: Close without further revision

### 4. Approval Process
When user approves:
1. For each line item:
   - Create POLineItemPriceHistory record (snapshot old value)
   - Update PO line item unitCost to submitted value
   - Recalculate PO line item subtotal
2. Recalculate PO totals (subtotal, total)
3. For each additional cost, create Cost record linked to PO
4. Update SupplierInvoice status to "approved"
5. Log activity in Activity Log
6. (Optional) Notify user via email/notification

### 5. Rejection for Revision
When user rejects with revision request:
1. Update current SupplierInvoice status to "rejected"
2. Save rejection notes
3. Create new SupplierInvoice with:
   - revisionNumber incremented
   - previousInvoiceId pointing to rejected one
   - New magic link with fresh expiration
4. Send email to supplier with new link and revision notes

### 6. Final Rejection
When user rejects finally:
1. Update SupplierInvoice status to "rejected"
2. Save rejection notes
3. No new invoice created
4. (Optional) Notify supplier

## User Flows

### View Pending Invoices
1. User navigates to Supplier Invoices page
2. Default filter shows "Pending" status
3. Sees list of invoices awaiting review
4. Can sort by: submitted date, variance, PO number

### Review Invoice
1. User clicks on a pending invoice
2. Review panel opens showing:
   - PO context (number, supplier, date)
   - Line items comparison table
   - Additional costs table
   - Totals summary with variance
   - Supplier notes
   - Revision history (if applicable)
3. User clicks Approve, Reject for Revision, or Reject Final
4. Confirmation dialog with optional notes
5. Action executed, panel closes

### View Invoice History
1. From PO detail, user can see all invoices for that PO
2. Shows revision chain: Invoice #1 → Invoice #2 (revision) → etc.
3. Can view any past invoice to see what was submitted

### View Price History
1. From invoice review or PO detail, click on a line item
2. Modal shows price history timeline
3. Each entry shows: date, price, reason, who made change
4. Links to supplier invoice (if price came from invoice)

## UI Requirements

### Supplier Invoices List Page
- Title: "Supplier Invoices"
- Subtitle: "Review and approve supplier price submissions"
- Filter tabs: All, Pending, Approved, Rejected

### Stats Bar
- Pending Review count
- Approved This Month count
- Total Variance (this month, in dollars)
- Avg Variance (percentage)

### Filters
- Status dropdown
- Date range (submitted date)
- Search by PO number or supplier name

### Invoices Table
Columns:
- PO Number (clickable to view PO)
- Supplier
- Submitted (date)
- Original Total
- Submitted Total
- Variance (amount with color: green if negative, red if positive)
- Status (badge)
- Actions (Review button for pending)

### Invoice Review Panel
Slide-out panel with sections:

**Header**
- PO Number (linked)
- Supplier name
- Status badge
- Submitted by (name + email)
- Submitted date

**Line Items Comparison Table**
Columns:
- Product (SKU + name)
- Qty
- Original Price
- Submitted Price
- Variance (with color coding)
- Notes

**Additional Costs Table**
Columns:
- Type (badge)
- Description
- Amount
- Notes

**Totals Summary**
- Original Subtotal
- Submitted Subtotal
- Additional Costs
- Submitted Total
- Variance (amount + percentage, with color)

**Supplier Notes**
- Text area showing supplier's notes

**Revision History** (if applicable)
- Timeline showing previous submissions
- Link to view each revision

**Actions**
- Approve (opens confirmation with optional notes)
- Reject for Revision (opens dialog requiring notes)
- Reject Final (opens dialog requiring notes)

### Price History Modal
- Product info header (SKU, name)
- Timeline of price changes
- Each entry shows: date, price, change reason, who, link to invoice

### Empty States
- No pending invoices: "All caught up!"
- No invoices at all: "No supplier invoices yet"

## Data Model

### SupplierInvoice
- id: string
- purchaseOrderId, poNumber: string
- supplierId, supplierName, supplierEmail: string
- magicLinkId, magicLinkExpiresAt, magicLinkCreatedAt: string
- submittedAt, submittedByName, submittedByEmail: string | null
- status: 'pending' | 'approved' | 'rejected' | 'revised' | 'expired'
- reviewedAt, reviewedByUserId, reviewedByUserName, reviewNotes: string | null
- lineItems: SupplierInvoiceLineItem[]
- additionalCosts: SupplierInvoiceCost[]
- originalSubtotal, submittedSubtotal, additionalCostsTotal, submittedTotal: number
- variance, variancePercent: number
- supplierNotes: string | null
- revisionNumber: number
- previousInvoiceId: string | null
- createdAt, updatedAt: string

### SupplierInvoiceLineItem
- id, supplierInvoiceId, poLineItemId: string
- sku, productName: string
- quantity: number
- originalUnitCost, submittedUnitCost: number
- originalSubtotal, submittedSubtotal, variance, variancePercent: number
- notes: string | null

### SupplierInvoiceCost
- id, supplierInvoiceId: string
- type: 'handling' | 'rush' | 'tooling' | 'shipping' | 'inspection' | 'other'
- description: string
- amount: number
- perUnit: boolean
- calculatedTotal: number | null
- notes: string | null

### POLineItemPriceHistory
- id, poLineItemId, purchaseOrderId: string
- unitCost, subtotal: number
- changedAt: string
- changedByUserId, changedByUserName: string | null
- changeReason: 'initial' | 'supplier_invoice' | 'manual_edit'
- supplierInvoiceId: string | null

## Configuration
- shell: true
