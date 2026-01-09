# Catalog Section

## Overview

The Catalog section manages products (SKUs) and suppliers as the foundational data for InventoryOps. It provides two tabbed views — Products and Suppliers — with rich list displays, quick add/edit via modal forms, and bulk operations.

## Components

### Catalog
The main section component with tab navigation between Products and Suppliers views.

**Props:** See `types.ts` for `CatalogProps`

### ProductsTable
Filterable, sortable data table for products with search, status filter, supplier filter, and row actions.

**Features:**
- Search by SKU, name, ASIN, FNSKU
- Filter by status (Active, Inactive, Archived)
- Filter by supplier
- Sort by SKU, Name, Cost, Stock, Status
- Import/Export buttons
- Row actions: Edit, Archive, Delete

### SuppliersTable
Filterable, sortable table for suppliers with contact info and metadata.

**Features:**
- Search by name, contact, email, country
- Sort by Name, Country, Product Count, Lead Time
- Row actions: Edit, Delete
- Responsive card layout on mobile

## User Flows

1. **View Products** — Browse all products in filterable table
2. **Add Product** — Click "Add Product" to open modal form
3. **Edit Product** — Click row menu > Edit
4. **Archive/Delete** — Click row menu > Archive or Delete
5. **Bulk Import** — Click Import button, upload CSV
6. **Export** — Click Export to download CSV
7. **Switch to Suppliers** — Click Suppliers tab
8. **Manage Suppliers** — Add, edit, delete suppliers

## Data Requirements

```typescript
// Products array
products: Product[]

// Suppliers array
suppliers: Supplier[]
```

## Screenshots

See `catalog-*.png` files in `/product/sections/catalog/`
