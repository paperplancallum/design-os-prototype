# Supplier Invoices User Journeys

## Overview
The Supplier Invoices section manages the review workflow for price submissions received from suppliers via magic links.

---

## Journeys

### J1: Review Pending Invoice
**Goal**: Compare quoted vs actual prices from supplier
**Preconditions**: Supplier has submitted invoice via magic link
**Steps**:
1. Navigate to Supplier Invoices
2. Filter to "Pending Review" status
3. Click invoice row to open review panel
4. Review line-by-line:
   - Original quoted price
   - Supplier's submitted price
   - Variance amount and percentage
5. Review additional costs submitted:
   - Handling fees
   - Rush fees
   - Other charges
6. Check variance history (if revision)
**Expected Result**: User understands price differences
**Affects**: Prepares for approval decision

---

### J2: Approve Supplier Invoice
**Goal**: Accept supplier pricing and update PO
**Preconditions**: Invoice reviewed
**Steps**:
1. In review panel, click "Approve"
2. Add optional approval notes
3. Confirm action
**Expected Result**:
- Invoice status → "approved"
- PO line item prices updated
- Cost records created for additional costs
**Affects**: PO prices updated, Invoices & Payments

---

### J3: Reject for Revision
**Goal**: Request supplier to resubmit with changes
**Preconditions**: Invoice reviewed, issues found
**Steps**:
1. In review panel, click "Reject for Revision"
2. Add notes explaining required changes
3. Confirm action
**Expected Result**:
- Invoice status → "revision-requested"
- New magic link generated
- Supplier notified
**Affects**: Supplier receives new link, revision tracking updated
