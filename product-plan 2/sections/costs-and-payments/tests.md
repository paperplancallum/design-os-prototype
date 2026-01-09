# Costs & Payments — Test Specifications

## Financial Summary Cards

- [ ] Total Costs card shows sum of all cost amounts
- [ ] Total Paid card shows sum of all paid amounts
- [ ] Outstanding card shows (total - paid)
- [ ] Upcoming This Week shows next 7 days due
- [ ] Overdue count shows number of overdue items
- [ ] Cards update when data changes

## Display & Empty States

- [ ] Shows "No costs recorded yet" when empty
- [ ] Shows "Add your first cost" link in empty state
- [ ] Displays costs in chronological table
- [ ] Most recent costs first by default

## Table Columns

- [ ] Date column (formatted MMM D, YYYY)
- [ ] Description column (clickable to view)
- [ ] Type badge column
- [ ] Linked Entity column with link icon
- [ ] Amount column (currency formatted)
- [ ] Paid column (green text)
- [ ] Balance column (amber if > 0)
- [ ] Status badge column
- [ ] Actions column

## Cost Type Badges

- [ ] Product costs show indigo badge
- [ ] Shipping costs show blue badge
- [ ] Duties costs show purple badge
- [ ] Inspection costs show cyan badge
- [ ] Storage costs show slate badge

## Payment Status Badges

- [ ] Unpaid shows gray badge with dot
- [ ] Partial shows amber badge with dot
- [ ] Paid shows green badge with dot
- [ ] Overdue shows red badge with dot

## Search & Filtering

- [ ] Search by description
- [ ] Search by linked entity name
- [ ] Filter by cost type (dropdown)
- [ ] Filter by payment status (dropdown)
- [ ] Filter by linked entity type (PO/Shipment/Batch)
- [ ] Date range filter
- [ ] Clear filters button
- [ ] Shows "No costs match" when no results

## Sorting

- [ ] Sort by date (default: newest first)
- [ ] Sort by amount
- [ ] Sort by balance
- [ ] Sort indicator visible

## Expandable Rows

- [ ] Chevron button expands row
- [ ] Expanded view shows payment schedule
- [ ] Payment schedule shows milestones with status
- [ ] Paid milestones show green indicator
- [ ] Pending milestones show gray indicator
- [ ] Overdue milestones show red indicator
- [ ] Expanded view shows payment history
- [ ] Payment history shows date, amount, method, reference

## Payment Schedule Display

- [ ] Shows milestone description
- [ ] Shows percentage and amount
- [ ] Shows due date
- [ ] Shows paid date if paid
- [ ] Shows "Overdue" if past due and unpaid
- [ ] Shows "Pending" if future

## Payment History Display

- [ ] Shows payment date
- [ ] Shows payment amount (green)
- [ ] Shows payment method
- [ ] Shows reference number

## Actions

- [ ] "Add Cost" button calls `onAddCost`
- [ ] View cost calls `onViewCost` with ID
- [ ] Edit calls `onEditCost` with ID
- [ ] Delete calls `onDeleteCost` with ID
- [ ] Record Payment button (only if balance > 0) calls `onRecordPayment`
- [ ] Clicking linked entity calls `onViewLinkedEntity`
- [ ] View Landed Cost calls `onViewLandedCost`

## Record Payment Flow

- [ ] Opens payment modal
- [ ] Shows remaining balance
- [ ] Amount input (default to balance)
- [ ] Payment method selector
- [ ] Reference field
- [ ] Date picker
- [ ] Save updates cost and refreshes

## Linked Entity Navigation

- [ ] PO links navigate to purchase order
- [ ] Shipment links navigate to shipment
- [ ] Batch links navigate to batch
- [ ] Link icon indicates navigation

## Landed Cost View

- [ ] Shows product/batch selector
- [ ] Displays all costs for selected item
- [ ] Shows cost breakdown by type
- [ ] Calculates per-unit cost
- [ ] Shows formula: (sum of costs) / units

## Responsive Behavior

- [ ] Table scrolls horizontally on mobile
- [ ] Summary cards stack on mobile
- [ ] Actions remain accessible
- [ ] Expanded rows readable

## Validation

- [ ] Payment amount cannot exceed balance
- [ ] Cost amount must be positive
- [ ] Due date required for scheduled payments
- [ ] Method required for payments
