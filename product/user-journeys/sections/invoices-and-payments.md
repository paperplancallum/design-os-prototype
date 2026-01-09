# Invoices & Payments User Journeys

## Overview
The Invoices & Payments section tracks financial obligations and manages milestone-based payment recording for POs, transfers, and inspections.

---

## Journeys

### J1: View Invoices
**Goal**: Review outstanding and paid invoices
**Preconditions**: Invoices exist in system
**Steps**:
1. Navigate to Invoices & Payments
2. View Invoices tab (default)
3. Use filters:
   - By type (Product, Shipping, Duties, Inspection)
   - By status (Pending, Partial, Paid)
   - By entity (specific PO or Transfer)
4. Sort by due date, amount, or age
5. Click row to view detail panel
**Expected Result**: User sees invoice list with status
**Affects**: None (read-only)

---

### J2: Record Payment
**Goal**: Record a payment against an invoice milestone
**Preconditions**: Invoice exists with triggered milestone
**Steps**:
1. Navigate to Invoices & Payments
2. Find invoice with pending payment
3. Click row to open detail panel
4. In Payment Schedule section, find triggered milestone
5. Click "Record Payment"
6. In modal:
   - Enter amount (max = milestone amount)
   - Select payment date
   - Choose payment method
   - Enter reference number
   - Attach proof of payment (optional)
7. Click "Submit"
**Expected Result**: Payment recorded, milestone marked paid
**Affects**: Invoice balance reduced, payment history updated

---

### J3: View Payment History
**Goal**: Review all payments made on an invoice
**Preconditions**: Payments have been recorded
**Steps**:
1. Open invoice detail panel
2. Scroll to Payment History section
3. View list of payments:
   - Date
   - Amount
   - Method
   - Reference
   - Attachments
4. Click payment row to view details/attachments
**Expected Result**: User sees complete payment trail
**Affects**: None (read-only)
