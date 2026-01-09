# Purchase Orders — Test Specifications

## Display & Empty States
- [ ] Shows "No purchase orders yet" when POs array is empty
- [ ] Shows "Create your first purchase order" link in empty state
- [ ] Displays POs in table format
- [ ] Shows PO count in header

## Table Columns
- [ ] PO Number column with link to details
- [ ] Supplier name column
- [ ] Status badge column
- [ ] Order Date column (formatted)
- [ ] Expected Date column (formatted)
- [ ] Line Items count
- [ ] Total amount (currency formatted)
- [ ] Actions column

## Status Badges
- [ ] Draft status shows gray badge
- [ ] Sent status shows blue badge
- [ ] Confirmed status shows indigo badge
- [ ] Partially Received shows amber badge
- [ ] Received status shows green badge
- [ ] Cancelled status shows red badge (strikethrough)

## Search & Filtering
- [ ] Search filters by PO number (case-insensitive)
- [ ] Search filters by supplier name
- [ ] Search filters by SKU in line items
- [ ] Status dropdown filters by status
- [ ] Supplier dropdown filters by supplier
- [ ] Date range picker filters by order date
- [ ] "Clear filters" resets all filters
- [ ] Shows "No purchase orders match" when no results

## Sorting
- [ ] Click PO# header sorts by PO number
- [ ] Click Supplier header sorts by supplier name
- [ ] Click Date header sorts by order date
- [ ] Click Total header sorts by total amount
- [ ] Sort indicator shows direction

## Expandable Rows
- [ ] Clicking row expands to show line items
- [ ] Expanded view shows line items table
- [ ] Line items show SKU, product name, quantity, unit cost, subtotal
- [ ] Shows notes if present
- [ ] Shows status history/timeline
- [ ] Clicking again collapses row

## Actions
- [ ] "Create PO" button calls `onCreatePO`
- [ ] Row click or View calls `onViewPO` with ID
- [ ] Edit menu item calls `onEditPO` with ID
- [ ] Duplicate menu item calls `onDuplicatePO` with ID
- [ ] Export PDF calls `onExportPDF` with ID
- [ ] Send to Supplier calls `onSendToSupplier` with ID
- [ ] Delete menu item calls `onDeletePO` with ID
- [ ] Status dropdown calls `onUpdateStatus` with ID and new status

## Status Update Restrictions
- [ ] Draft POs can be edited
- [ ] Sent POs cannot add/remove line items
- [ ] Received POs cannot change status back
- [ ] Cancelled POs show as readonly

## Line Items Display
- [ ] Shows SKU in monospace font
- [ ] Shows product name
- [ ] Shows quantity ordered
- [ ] Shows unit cost
- [ ] Shows line subtotal
- [ ] Shows total at bottom

## Date Display
- [ ] Order date formatted as "MMM D, YYYY"
- [ ] Expected date formatted as "MMM D, YYYY"
- [ ] Received date shows if applicable
- [ ] Overdue dates highlighted in red

## Summary Stats
- [ ] Shows total PO count
- [ ] Shows total value across all POs
- [ ] Shows count by status

## Responsive Behavior
- [ ] Table scrolls horizontally on mobile
- [ ] Actions menu remains accessible
- [ ] Key columns visible on smaller screens

## Keyboard Navigation
- [ ] Tab navigates through rows
- [ ] Enter expands/collapses row
- [ ] Escape closes menus
