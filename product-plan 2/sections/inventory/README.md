# Inventory Section

## Overview

Track inventory batches through pipeline stages (ordered → factory → inspected → in transit → warehouse → Amazon). Users can view batches in either a visual kanban board or table format, move items between stages, and reconcile quantities with Amazon.

## Components

### InventoryView
The main section component with view toggle (pipeline/table), filters, and batch list.

**Props:** See `types.ts` for `InventoryProps`

### PipelineColumn
Kanban column for a single pipeline stage, containing batch cards.

### BatchCard
Card component for batch display in pipeline view.

**Features:**
- SKU and product name
- Quantity display
- Supplier and PO link
- ETA or arrival date
- Stage movement buttons
- Attachment indicators

### BatchTableRow
Table row component for batch display in table view.

**Features:**
- All batch data in columnar format
- Stage dropdown for quick moves
- Expandable for stage history
- Row actions menu

## Pipeline Stages

```
Ordered → At Factory → Inspected → In Transit → At Warehouse → At Amazon
```

| Stage | Color |
|-------|-------|
| Ordered | Slate |
| At Factory | Blue |
| Inspected | Cyan |
| In Transit | Amber |
| At Warehouse | Purple |
| At Amazon | Green |

## User Flows

1. **View Pipeline** — See all batches in kanban columns by stage
2. **Switch to Table** — Click toggle to see table view
3. **Move Batch** — Drag card between columns or use dropdown
4. **View Batch Details** — Click batch card/row to open detail panel
5. **Create Batch** — Click "Create Batch" button
6. **Edit Batch** — Update quantities, dates, notes
7. **Add Attachments** — Upload photos/documents to batch
8. **Reconcile with Amazon** — Import Amazon data, flag discrepancies

## Amazon Reconciliation

- Import Amazon inventory report
- Compare expected quantities vs actual
- Flag discrepancies (missing units)
- Track reconciliation status per batch

## Data Requirements

```typescript
batches: Batch[]
pipelineStages: PipelineStage[]
amazonReconciliation: AmazonReconciliation[]
```

## Screenshots

See `inventory-*.png` files in `/product/sections/inventory/`
