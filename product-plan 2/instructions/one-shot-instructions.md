# InventoryOps — Complete Implementation Guide

This guide combines all milestones for implementing the complete InventoryOps application in a single session.

## Overview

InventoryOps is an operations management system for Amazon FBA businesses that tracks inventory from purchase order through to Amazon, with full cost allocation, batch tracking, and quality control.

## Tech Stack Requirements

- **Frontend**: React 18+, TypeScript 5+
- **Styling**: Tailwind CSS v4
- **Icons**: lucide-react
- **Routing**: React Router, Next.js, or similar
- **State**: React Query, Zustand, or local state
- **Optional**: PostgreSQL/Supabase for backend

## Implementation Order

1. Foundation (Shell, Navigation, Design Tokens)
2. Catalog (Products & Suppliers)
3. Purchase Orders
4. Inventory (Batch Pipeline)
5. Costs & Payments
6. Inspections

---

## Milestone 1: Foundation

### Setup
```bash
npm create vite@latest inventoryops -- --template react-ts
cd inventoryops
npm install tailwindcss lucide-react
```

### Design Tokens
- Primary: `indigo` (buttons, links, accents)
- Secondary: `amber` (tags, highlights, warnings)
- Neutral: `slate` (backgrounds, text, borders)
- Fonts: Inter (headings/body), IBM Plex Mono (code)

### Shell Components
Copy from `shell/`:
- AppShell.tsx
- MainNav.tsx
- UserMenu.tsx

### Navigation
```
/ → Dashboard
/catalog → Catalog
/purchase-orders → Purchase Orders
/inventory → Inventory
/costs → Costs & Payments
/inspections → Inspections
```

---

## Milestone 2: Catalog

### Components
Copy from `sections/catalog/`:
- Catalog.tsx
- ProductsTable.tsx
- SuppliersTable.tsx
- types.ts

### Features
- Tab navigation (Products / Suppliers)
- Searchable, filterable tables
- Status badges (Active/Inactive/Archived)
- CRUD operations via modals
- Import/Export CSV

### Data Model
```typescript
interface Product {
  id: string
  sku: string
  name: string
  unitCost: number
  supplierId: string
  stockLevel: number
  asin: string
  fnsku: string
  status: 'active' | 'inactive' | 'archived'
}

interface Supplier {
  id: string
  name: string
  contactName: string
  contactEmail: string
  country: string
  productCount: number
  leadTimeDays: number
  paymentTerms: string
}
```

---

## Milestone 3: Purchase Orders

### Components
Copy from `sections/purchase-orders/`:
- PurchaseOrdersView.tsx
- POTableRow.tsx
- types.ts

### Features
- PO creation with line items
- Status workflow (Draft → Sent → Confirmed → Received)
- Expandable rows showing line items
- PDF export
- Send to supplier action

### Status Flow
```
Draft → Sent → Confirmed → Partially Received → Received
                     └→ Cancelled
```

---

## Milestone 4: Inventory

### Components
Copy from `sections/inventory/`:
- InventoryView.tsx
- PipelineColumn.tsx
- BatchCard.tsx
- BatchTableRow.tsx
- types.ts

### Features
- Pipeline (Kanban) view
- Table view with toggle
- Drag-and-drop stage transitions
- Stage history tracking
- File attachments
- Amazon reconciliation

### Pipeline Stages
```
Ordered → At Factory → Inspected → In Transit → At Warehouse → At Amazon
```

### Auto-Create Batches
When PO confirmed, create batches from line items.

---

## Milestone 5: Costs & Payments

### Components
Copy from `sections/costs-and-payments/`:
- CostsPaymentsView.tsx
- CostTableRow.tsx
- types.ts

### Features
- Financial summary cards
- Cost type categories
- Payment schedules with milestones
- Payment recording
- Overdue detection
- Landed cost calculation

### Cost Types
- Product (PO)
- Shipping (Shipment)
- Duties (Shipment)
- Inspection (Batch)
- Storage (Batch)

### Auto-Create Costs
When PO confirmed, create product cost with payment schedule.

---

## Milestone 6: Inspections

### Components
Copy from `sections/inspections/`:
- InspectionsView.tsx
- InspectionTableRow.tsx
- types.ts

### Features
- Schedule inspections for batches
- Record results (pass/fail)
- Defect tracking with severity
- Measurement checks
- Packaging verification
- Photo gallery
- Rework requests
- Re-inspection scheduling

### AQL Thresholds
- Minor: ≤4% acceptable
- Major: ≤2.5% acceptable
- Critical: 0% (any fails)

---

## Integration Points

### PO → Batches
When PO status changes to "Confirmed":
1. Create batch for each line item
2. Set batch stage to "ordered"
3. Create product cost record

### Batch → Inspection
When batch at "factory" stage:
1. Enable scheduling inspection
2. After pass, move to "inspected" stage
3. After fail, create rework request

### Costs → Landed Cost
Calculate per-unit cost:
```
Landed Cost = (PO Costs + Shipping + Duties + Inspection + Storage) / Units
```

---

## Database Schema Summary

```sql
-- Core entities
products, suppliers, purchase_orders, po_line_items
batches, batch_stage_history, batch_attachments
costs, payment_schedule, payments
inspections, inspection_defects, inspection_measurements
inspection_photos, rework_requests
amazon_reconciliation
```

---

## Testing

Each section has a `tests.md` file with comprehensive test cases covering:
- Display and empty states
- CRUD operations
- Search and filtering
- Sorting
- Status transitions
- Responsive behavior
- Edge cases

---

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] File storage configured (photos/attachments)
- [ ] PDF generation working
- [ ] Dark mode tested
- [ ] Mobile responsive tested
- [ ] Error handling implemented
- [ ] Loading states added
