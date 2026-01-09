# Inventory Specification

## Overview
Track inventory batches through pipeline stages (ordered → factory → inspected → in transit → warehouse → Amazon). Users can view batches in either a visual kanban board or table format, move items between stages, and reconcile quantities with Amazon.

## User Flows
- View all batches in pipeline (kanban) or table view, toggle between them
- Create batches manually or have them auto-generated from Purchase Orders
- Move batches between stages via drag-drop (pipeline) or dropdown (table)
- Open batch detail to view full stage history/timeline
- Edit batch info (quantities, dates, notes, costs)
- Split a batch into multiple batches or merge batches together
- Attach documents and photos to batches (inspection photos, shipping docs)
- Import Amazon inventory data and compare against expected quantities
- Track and flag discrepancies between batch quantities and Amazon

## UI Requirements
- Pipeline/kanban view with columns for each stage
- Table view with sortable columns and stage status
- Toggle control to switch between views
- Batch cards showing: SKU, quantity, stage, dates, supplier, PO link, costs, ETA
- Batch detail panel/modal with timeline and edit capabilities
- Amazon reconciliation view with discrepancy highlighting

## Configuration

```yaml
shell: true
tabs:
  - pipeline       # Kanban/table view of batches
  - amazon         # Amazon inventory sync
```

---

## Amazon Inventory Integration

### Sync Status
Header banner shows Amazon sync status:
- Last sync timestamp
- Sync status indicator (synced, syncing, error)
- "Sync Now" button
- Number of discrepancies

### Amazon Inventory Table
Dedicated view showing inventory synced from Amazon SP-API:
- Columns: FNSKU, SKU, Title, Fulfillable, Inbound, Reserved, Total
- Filter by marketplace, FC location
- Discrepancy highlighting when quantities don't match internal records

### SKU Mapping
Modal for mapping internal SKUs to Amazon FNSKUs:
- Search internal catalog
- Link to Amazon listing
- Auto-match suggestions based on SKU similarity
- Bulk mapping via CSV import

## Multi-Select Transfer Initiation

Select multiple stock items to initiate a transfer:
1. Enable selection mode
2. Check multiple batches/items
3. "Initiate Transfer" bar appears at bottom
4. Shows selected quantity summary
5. Click to open Transfer form pre-filled with selected items
