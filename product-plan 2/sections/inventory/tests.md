# Inventory — Test Specifications

## Pipeline View

### Display & Empty States
- [ ] Shows empty column message when no batches in stage
- [ ] Displays batches as cards within columns
- [ ] Columns ordered: Ordered → Factory → Inspected → In Transit → Warehouse → Amazon
- [ ] Each column shows batch count
- [ ] Column headers show stage name

### Batch Cards
- [ ] Shows SKU in monospace font
- [ ] Shows product name (truncated if long)
- [ ] Shows quantity with unit count
- [ ] Shows supplier name
- [ ] Shows PO number as link
- [ ] Shows expected/actual arrival date
- [ ] Shows attachment count if attachments exist
- [ ] Card has appropriate stage color accent

### Stage Movement (Pipeline)
- [ ] Cards can be dragged to adjacent columns
- [ ] Drag preview shows card position
- [ ] Drop zone highlights on hover
- [ ] Dropping calls `onMoveBatch` with batch ID and new stage
- [ ] Cannot skip stages (ordered → inspected not allowed)

### View Toggle
- [ ] Toggle between Pipeline and Table view
- [ ] Active view button highlighted
- [ ] Switching preserves filters
- [ ] Animation on view change

## Table View

### Display
- [ ] Shows all batches in sortable table
- [ ] Columns: SKU, Product, Qty, Stage, Supplier, PO, ETA, Actions
- [ ] Stage shown as colored badge
- [ ] Row hover effect

### Sorting
- [ ] Sort by SKU
- [ ] Sort by quantity
- [ ] Sort by stage order
- [ ] Sort by ETA
- [ ] Sort indicator visible

### Stage Dropdown
- [ ] Each row has stage dropdown
- [ ] Dropdown shows available next stages
- [ ] Selecting stage calls `onMoveBatch`
- [ ] Disabled for "At Amazon" stage (final)

### Expandable Rows
- [ ] Click row to expand
- [ ] Expanded view shows stage history timeline
- [ ] Shows notes if present
- [ ] Shows attachments if present

## Search & Filtering

- [ ] Search by SKU
- [ ] Search by product name
- [ ] Search by PO number
- [ ] Search by supplier name
- [ ] Filter by stage (dropdown)
- [ ] Filter by supplier (dropdown)
- [ ] Clear filters button
- [ ] Shows "No batches match" when no results

## Batch Actions

- [ ] "Create Batch" button calls `onCreateBatch`
- [ ] View/click calls `onViewBatch` with ID
- [ ] Edit calls `onEditBatch` with ID
- [ ] Delete calls `onDeleteBatch` with ID
- [ ] Split batch calls `onSplitBatch` with ID
- [ ] Add attachment calls `onAddAttachment`
- [ ] Remove attachment calls `onRemoveAttachment`

## Amazon Reconciliation Tab

- [ ] Shows reconciliation records
- [ ] Displays expected vs actual quantities
- [ ] Shows discrepancy amount
- [ ] Matched records show green indicator
- [ ] Discrepancy records show red indicator
- [ ] "Import Amazon Data" button calls `onImportAmazonData`
- [ ] Reconcile batch calls `onReconcileBatch`

## Summary Stats

- [ ] Total batches count
- [ ] Count per stage
- [ ] Total units in pipeline
- [ ] Units at Amazon

## Stage History

- [ ] Shows timeline of stage changes
- [ ] Each entry has date/time
- [ ] Each entry has optional note
- [ ] Current stage highlighted

## Attachments

- [ ] Shows attachment count on card
- [ ] Clicking shows attachment list
- [ ] Photos show thumbnail
- [ ] Documents show icon
- [ ] Upload button for adding
- [ ] Delete button for removing

## Responsive Behavior

- [ ] Pipeline columns scroll horizontally on mobile
- [ ] Cards stack within columns
- [ ] Table switches to card layout on mobile
- [ ] Actions remain accessible

## Keyboard Navigation

- [ ] Tab through batch cards
- [ ] Arrow keys move focus between columns
- [ ] Enter opens batch details
- [ ] Escape closes modals
