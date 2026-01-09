# Catalog — Test Specifications

## Products Tab

### Display & Empty States
- [ ] Shows "No products yet" message when products array is empty
- [ ] Shows "Add your first product" link in empty state
- [ ] Displays products in table with columns: SKU, Product, Supplier, Cost, Stock, Status
- [ ] Shows product count badge on tab (e.g., "Products (8)")
- [ ] Truncates long product names appropriately
- [ ] Displays ASIN and FNSKU under product name

### Status Badges
- [ ] Active products show green badge
- [ ] Inactive products show amber badge
- [ ] Archived products show gray badge

### Stock Level Indicators
- [ ] Zero stock shows red text
- [ ] Low stock (<500) shows amber text
- [ ] Normal stock shows default text

### Search & Filtering
- [ ] Search filters by SKU (case-insensitive)
- [ ] Search filters by product name
- [ ] Search filters by ASIN
- [ ] Search filters by FNSKU
- [ ] Status dropdown filters products (All, Active, Inactive, Archived)
- [ ] Supplier dropdown filters products by supplier
- [ ] "Clear" button appears when filters are active
- [ ] Clear button resets all filters and search
- [ ] Shows "No products match your filters" when no results

### Sorting
- [ ] Click SKU header sorts by SKU
- [ ] Click Product header sorts by name
- [ ] Click Cost header sorts by unit cost
- [ ] Click Stock header sorts by stock level
- [ ] Click Status header sorts by status
- [ ] Second click reverses sort direction
- [ ] Sort indicator arrow shows current sort column and direction

### Actions
- [ ] "Add Product" button calls `onCreateProduct`
- [ ] "Import" button calls `onImportProducts`
- [ ] "Export" button calls `onExportProducts`
- [ ] Row menu opens on click
- [ ] "Edit" calls `onEditProduct` with product ID
- [ ] "Archive" calls `onArchiveProduct` with product ID
- [ ] "Delete" calls `onDeleteProduct` with product ID
- [ ] Menu closes when clicking outside
- [ ] Menu closes after action selection

### Footer
- [ ] Shows "Showing X of Y products" count
- [ ] Count updates when filters change

## Suppliers Tab

### Display & Empty States
- [ ] Tab shows supplier count badge
- [ ] Shows "No suppliers yet" when empty
- [ ] Shows "Add your first supplier" link in empty state
- [ ] Desktop: Displays table with columns
- [ ] Mobile: Displays card layout

### Table Columns (Desktop)
- [ ] Supplier name column
- [ ] Contact (name + email) column
- [ ] Country with globe icon
- [ ] Products count badge
- [ ] Lead time with clock icon
- [ ] Payment terms column

### Search
- [ ] Filters by supplier name
- [ ] Filters by contact name
- [ ] Filters by email
- [ ] Filters by country

### Sorting
- [ ] Sort by supplier name
- [ ] Sort by country
- [ ] Sort by product count
- [ ] Sort by lead time

### Actions
- [ ] "Add Supplier" button calls `onCreateSupplier`
- [ ] Row menu: Edit calls `onEditSupplier`
- [ ] Row menu: Delete calls `onDeleteSupplier`

### Mobile Layout
- [ ] Cards show supplier name and country
- [ ] Cards show contact info
- [ ] Cards show product count and lead time
- [ ] Cards show payment terms
- [ ] Menu accessible from card

## Tab Navigation
- [ ] Products tab is active by default
- [ ] Clicking Suppliers tab switches view
- [ ] Active tab has indigo highlight
- [ ] Tab badges show correct counts

## Responsive Behavior
- [ ] Supplier column hidden on smaller screens (Products table)
- [ ] Stock column hidden on mobile (Products table)
- [ ] Suppliers table switches to card layout on mobile
- [ ] Import/Export text hidden on small screens (icons only)

## Accessibility
- [ ] Tables have proper header associations
- [ ] Interactive elements are keyboard accessible
- [ ] Sort buttons announce state to screen readers
- [ ] Empty states provide clear guidance
