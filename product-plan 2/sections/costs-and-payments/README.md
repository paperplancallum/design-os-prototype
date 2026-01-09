# Costs & Payments Section

## Overview

Track all expenses (product costs, shipping, duties, inspections, storage) and payments across purchase orders, shipments, and batches. Support payment schedules with terms like deposits and final payments. Calculate landed cost per unit by distributing costs across batches.

## Components

### CostsPaymentsView
The main section component with financial summary cards, filters, and cost list.

**Props:** See `types.ts` for `CostsPaymentsProps`

### CostTableRow
Table row component for cost display with expandable payment details.

**Features:**
- Date and description
- Cost type badge
- Linked entity (PO/Shipment/Batch) with link
- Amount, paid, and balance
- Payment status badge
- Expandable payment schedule and history
- Record payment button
- Row actions menu

## Cost Types

| Type | Color | Description |
|------|-------|-------------|
| Product | Indigo | Product costs linked to POs |
| Shipping | Blue | Freight and shipping costs |
| Duties | Purple | Customs and import duties |
| Inspection | Cyan | QC inspection fees |
| Storage | Slate | Warehouse storage fees |

## Payment Statuses

| Status | Color | Description |
|--------|-------|-------------|
| Unpaid | Gray | No payments made |
| Partial | Amber | Some payments made, balance remaining |
| Paid | Green | Fully paid |
| Overdue | Red | Past due date, unpaid |

## User Flows

1. **View Financial Summary** — See total costs, paid, outstanding, upcoming
2. **Browse Costs** — Filter and search cost records
3. **Add Cost** — Create new cost linked to PO/Shipment/Batch
4. **Set Payment Schedule** — Define deposit, final payment terms
5. **Record Payment** — Log payment against a cost
6. **View Payment History** — Expand row to see all payments
7. **Link to Entity** — Click linked entity to navigate
8. **View Landed Cost** — See per-unit cost breakdown

## Financial Summary Cards

- **Total Costs** — Sum of all cost amounts
- **Total Paid** — Sum of all payments made
- **Outstanding** — Total minus paid
- **Upcoming This Week** — Payments due in next 7 days
- **Overdue Count** — Number of overdue costs

## Data Requirements

```typescript
costs: Cost[]
costTypes: CostTypeOption[]
summary: FinancialSummary
```

## Screenshots

See `costs-*.png` files in `/product/sections/costs-and-payments/`
