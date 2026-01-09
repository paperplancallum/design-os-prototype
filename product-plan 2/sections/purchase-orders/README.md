# Purchase Orders Section

## Overview

Create and track purchase orders with suppliers. Users can create POs by selecting a supplier, adding line items (products + quantities), setting expected dates, and specifying payment terms. Costs auto-calculate from product prices.

## Components

### PurchaseOrdersView
The main section component with search, filters, and PO table.

**Props:** See `types.ts` for `PurchaseOrdersProps`

### POTableRow
Individual table row component for a purchase order.

**Features:**
- PO number and supplier display
- Status badge with color coding
- Order date and expected date
- Line items count
- Total amount
- Expandable to show line items
- Row actions menu

## User Flows

1. **View POs** — Browse all purchase orders in table
2. **Filter POs** — Filter by status, supplier, or search by PO#/SKU
3. **Create PO** — Click "Create PO" button
4. **View PO Details** — Click on a PO to expand line items
5. **Edit PO** — Click row menu > Edit
6. **Duplicate PO** — Click row menu > Duplicate
7. **Export PDF** — Click row menu > Export PDF
8. **Send to Supplier** — Click row menu > Send
9. **Update Status** — Use status dropdown in expanded view

## Status Flow

```
Draft → Sent → Confirmed → Partially Received → Received
                     └────────────────────────→ Cancelled
```

## Status Badges

| Status | Color |
|--------|-------|
| Draft | Gray |
| Sent | Blue |
| Confirmed | Indigo |
| Partially Received | Amber |
| Received | Green |
| Cancelled | Red |

## Data Requirements

```typescript
purchaseOrders: PurchaseOrder[]
poStatuses: POStatusOption[]
suppliers: Supplier[]
```

## Screenshots

See `purchase-orders-*.png` files in `/product/sections/purchase-orders/`
