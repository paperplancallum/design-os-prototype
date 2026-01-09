# Milestone 4: Inventory

## Objective

Implement the Inventory section for tracking batches through pipeline stages.

## Prerequisites

- Milestone 3 (Purchase Orders) completed — POs create batches

## Source Files

From `sections/inventory/`:
- `InventoryView.tsx` — Main section with view toggle
- `PipelineColumn.tsx` — Kanban column
- `BatchCard.tsx` — Card for pipeline view
- `BatchTableRow.tsx` — Row for table view
- `types.ts` — TypeScript interfaces
- `data.json` — Sample data
- `tests.md` — Test specifications

## Tasks

### 1. Copy Components

```
src/
  sections/
    inventory/
      InventoryView.tsx
      PipelineColumn.tsx
      BatchCard.tsx
      BatchTableRow.tsx
      types.ts
      index.ts
```

### 2. Create Inventory Page

```typescript
import { InventoryView } from '@/sections/inventory'

export default function InventoryPage() {
  return (
    <InventoryView
      batches={batches}
      pipelineStages={pipelineStages}
      amazonReconciliation={reconciliationData}
      onViewBatch={handleViewBatch}
      onEditBatch={handleEditBatch}
      onDeleteBatch={handleDeleteBatch}
      onCreateBatch={handleCreateBatch}
      onMoveBatch={handleMoveBatch}
      onSplitBatch={handleSplitBatch}
      onMergeBatches={handleMergeBatches}
      onAddAttachment={handleAddAttachment}
      onRemoveAttachment={handleRemoveAttachment}
      onImportAmazonData={handleImportAmazonData}
      onReconcileBatch={handleReconcileBatch}
    />
  )
}
```

### 3. Implement Pipeline Drag & Drop

Use a drag-and-drop library:

**Option A: @dnd-kit/core**
```typescript
import { DndContext, closestCenter } from '@dnd-kit/core'

function handleDragEnd(event) {
  const { active, over } = event
  if (over && active.data.current.stage !== over.id) {
    onMoveBatch(active.id, over.id as BatchStage)
  }
}
```

**Option B: react-beautiful-dnd**
```typescript
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
```

### 4. Auto-Create Batches from POs

When a PO status changes to "Confirmed", auto-create batches:

```typescript
const createBatchesFromPO = (po: PurchaseOrder) => {
  return po.lineItems.map(item => ({
    id: crypto.randomUUID(),
    sku: item.sku,
    productName: item.productName,
    quantity: item.quantity,
    stage: 'ordered' as BatchStage,
    supplierName: po.supplierName,
    poNumber: po.poNumber,
    shipmentId: null,
    unitCost: item.unitCost,
    totalCost: item.subtotal,
    orderedDate: po.orderDate,
    expectedArrival: po.expectedDate,
    actualArrival: null,
    notes: '',
    stageHistory: [{
      stage: 'ordered',
      date: new Date().toISOString(),
      note: `Created from ${po.poNumber}`
    }],
    attachments: []
  }))
}
```

### 5. Stage History Tracking

Record stage changes:
```typescript
const moveBatch = (batchId: string, newStage: BatchStage, note?: string) => {
  setBatches(batches.map(batch => {
    if (batch.id !== batchId) return batch
    return {
      ...batch,
      stage: newStage,
      stageHistory: [
        ...batch.stageHistory,
        {
          stage: newStage,
          date: new Date().toISOString(),
          note: note || ''
        }
      ]
    }
  }))
}
```

### 6. Implement File Attachments

For photos and documents:
```typescript
const handleAddAttachment = async (batchId: string, file: File) => {
  const url = await uploadFile(file) // Your upload logic
  const attachment: Attachment = {
    id: crypto.randomUUID(),
    type: file.type.startsWith('image/') ? 'photo' : 'document',
    name: file.name,
    uploadedAt: new Date().toISOString(),
    url
  }
  // Add to batch
}
```

### 7. Amazon Reconciliation

Import Amazon inventory report and compare:
```typescript
const reconcileBatch = (batchId: string, amazonQuantity: number) => {
  const batch = batches.find(b => b.id === batchId)
  const discrepancy = amazonQuantity - batch.quantity

  return {
    id: crypto.randomUUID(),
    batchId,
    sku: batch.sku,
    expectedQuantity: batch.quantity,
    amazonQuantity,
    discrepancy,
    status: discrepancy === 0 ? 'matched' : 'discrepancy',
    reconciledAt: new Date().toISOString(),
    notes: ''
  }
}
```

### 8. Database Schema

```sql
CREATE TABLE batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  sku VARCHAR(50) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  stage VARCHAR(30) NOT NULL DEFAULT 'ordered',
  supplier_name VARCHAR(255),
  po_id UUID REFERENCES purchase_orders(id),
  po_number VARCHAR(50),
  shipment_id UUID REFERENCES shipments(id),
  unit_cost DECIMAL(10, 2),
  total_cost DECIMAL(12, 2),
  ordered_date DATE,
  expected_arrival DATE,
  actual_arrival DATE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE batch_stage_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id UUID REFERENCES batches(id) ON DELETE CASCADE,
  stage VARCHAR(30) NOT NULL,
  changed_at TIMESTAMP DEFAULT NOW(),
  note TEXT
);

CREATE TABLE batch_attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id UUID REFERENCES batches(id) ON DELETE CASCADE,
  type VARCHAR(20) NOT NULL,
  name VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  uploaded_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE amazon_reconciliation (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id UUID REFERENCES batches(id),
  sku VARCHAR(50) NOT NULL,
  expected_quantity INTEGER NOT NULL,
  amazon_quantity INTEGER NOT NULL,
  discrepancy INTEGER NOT NULL,
  status VARCHAR(20) NOT NULL,
  reconciled_at TIMESTAMP DEFAULT NOW(),
  notes TEXT
);
```

## Verification

- [ ] Pipeline view shows columns for all stages
- [ ] Batch cards display correctly
- [ ] Drag and drop moves batches between stages
- [ ] Table view displays all batch data
- [ ] View toggle switches between pipeline and table
- [ ] Stage dropdown in table view works
- [ ] Expandable rows show stage history
- [ ] Create batch works
- [ ] Edit batch works
- [ ] Split batch creates two batches
- [ ] Attachments can be added and removed
- [ ] Amazon reconciliation shows discrepancies
- [ ] Filters and search work

## Next Milestone

Once Inventory is complete, proceed to **Milestone 5: Costs & Payments**.
