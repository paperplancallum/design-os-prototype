# Milestone 3: Purchase Orders

## Objective

Implement the Purchase Orders section for creating and tracking POs with suppliers.

## Prerequisites

- Milestone 1 (Foundation) completed
- Milestone 2 (Catalog) completed — suppliers available for PO creation

## Source Files

From `sections/purchase-orders/`:
- `PurchaseOrdersView.tsx` — Main section component
- `POTableRow.tsx` — Table row component
- `types.ts` — TypeScript interfaces
- `data.json` — Sample data
- `tests.md` — Test specifications

## Tasks

### 1. Copy Components

```
src/
  sections/
    purchase-orders/
      PurchaseOrdersView.tsx
      POTableRow.tsx
      types.ts
      index.ts
```

### 2. Create Purchase Orders Page

```typescript
import { PurchaseOrdersView } from '@/sections/purchase-orders'
import { purchaseOrdersData } from './data.json'

export default function PurchaseOrdersPage() {
  return (
    <PurchaseOrdersView
      purchaseOrders={purchaseOrdersData.purchaseOrders}
      poStatuses={purchaseOrdersData.poStatuses}
      suppliers={purchaseOrdersData.suppliers}
      onViewPO={handleViewPO}
      onEditPO={handleEditPO}
      onDeletePO={handleDeletePO}
      onCreatePO={handleCreatePO}
      onDuplicatePO={handleDuplicatePO}
      onExportPDF={handleExportPDF}
      onSendToSupplier={handleSendToSupplier}
      onUpdateStatus={handleUpdateStatus}
    />
  )
}
```

### 3. Implement PO Creation Modal

Create a multi-step modal for PO creation:

**Step 1: Select Supplier**
- Supplier dropdown from Catalog
- Shows supplier details on selection

**Step 2: Add Line Items**
- Product search/dropdown
- Quantity input
- Unit cost (auto-filled from product)
- Add multiple line items
- Running total display

**Step 3: Order Details**
- Expected date picker
- Payment terms (auto-filled from supplier)
- Notes textarea
- Save as Draft or Send to Supplier

### 4. Implement Status Transitions

Valid status transitions:
```
draft → sent (Send to Supplier action)
sent → confirmed (Supplier confirms)
confirmed → partially-received (Some items received)
partially-received → received (All items received)
confirmed → received (All items at once)
any → cancelled (Cancel action)
```

### 5. Implement PDF Export

Generate PDF with:
- PO header (number, date, supplier)
- Line items table
- Totals
- Terms and notes

Options:
- `@react-pdf/renderer` for client-side
- Server-side generation with Puppeteer

### 6. Database Schema

```sql
CREATE TABLE purchase_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  po_number VARCHAR(50) UNIQUE NOT NULL,
  supplier_id UUID REFERENCES suppliers(id) NOT NULL,
  status VARCHAR(30) DEFAULT 'draft',
  order_date DATE NOT NULL,
  expected_date DATE,
  received_date DATE,
  payment_terms TEXT,
  notes TEXT,
  subtotal DECIMAL(12, 2) DEFAULT 0,
  total DECIMAL(12, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE po_line_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  purchase_order_id UUID REFERENCES purchase_orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  sku VARCHAR(50) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  unit_cost DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(12, 2) NOT NULL
);

CREATE TABLE po_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  purchase_order_id UUID REFERENCES purchase_orders(id) ON DELETE CASCADE,
  status VARCHAR(30) NOT NULL,
  changed_at TIMESTAMP DEFAULT NOW(),
  note TEXT
);
```

### 7. PO Number Generation

Auto-generate PO numbers:
```typescript
const generatePONumber = async () => {
  const year = new Date().getFullYear()
  const count = await getNextPOSequence(year)
  return `PO-${year}-${String(count).padStart(3, '0')}`
}
```

## Verification

- [ ] PO table displays all columns
- [ ] Status badges show correct colors
- [ ] Search filters by PO#, supplier, SKU
- [ ] Status filter works
- [ ] Supplier filter works
- [ ] Expandable rows show line items
- [ ] Create PO flow works end-to-end
- [ ] Edit PO works (respecting status restrictions)
- [ ] Duplicate creates new draft with same line items
- [ ] Status updates work
- [ ] Delete works (with confirmation)
- [ ] PDF export generates correct document
- [ ] Empty state displays correctly

## Next Milestone

Once Purchase Orders is complete, proceed to **Milestone 4: Inventory**.
