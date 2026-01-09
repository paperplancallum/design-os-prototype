# Catalog Specification

## Overview
The Catalog section manages products (SKUs) and suppliers as the foundational data for InventoryOps. It provides two tabbed views — Products and Suppliers — with rich list displays, quick add/edit via modal forms, and bulk operations.

## User Flows
- View and browse all products in a filterable table (SKU, name, cost, supplier, stock, ASIN/FNSKU, status)
- Add a new product via modal form, linking it to a primary supplier
- Edit an existing product's details via modal
- Archive or delete inactive products
- View and browse all suppliers in a table (name, contact, country, product count, lead time, payment terms)
- Add and edit suppliers via modal form
- Search and filter products by supplier, status, or other criteria
- Bulk import products from CSV
- Export products to CSV

## UI Requirements
- Tab navigation between Products and Suppliers views
- Data table with sortable columns and pagination
- Search bar and filter dropdowns
- "Add Product" / "Add Supplier" buttons triggering modal forms
- Row actions for edit, archive/delete
- Import/export buttons in table toolbar

## Configuration

```yaml
shell: true
tabs:
  - products
  - suppliers
```

---

## Product Detail Panel

When clicking a product row, a slide-over panel shows full product details:
- Product header with image, name, SKU, status badge
- Amazon identifiers (ASIN, FNSKU)
- Supplier and cost information
- Stock breakdown by location (popover)
- Link to edit product

## SKU Variants

Products can have multiple SKU variants (size, color, etc.):
- "SKU Variants" table within product detail
- "Add SKU Variant" button opens modal
- Variant attributes configurable
- Each variant tracks its own stock

## Stock Breakdown

Stock breakdown popover shows:
- Quantity at each location (warehouses, Amazon FCs)
- In-transit quantities
- Total available stock
- Click to navigate to Inventory section filtered by product
