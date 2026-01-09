# Catalog User Journeys

## Overview
The Catalog section manages products (SKUs) as foundational data, including Amazon identifiers and supplier links.

---

## Journeys

### J1: Add Product
**Goal**: Create a new product in the catalog
**Preconditions**: At least one supplier exists
**Steps**:
1. Navigate to Catalog
2. Ensure "Products" tab is selected
3. Click "Add Product" button
4. Fill required fields:
   - SKU code
   - Product name
   - Unit cost
5. Select supplier from dropdown
6. Add Amazon identifiers (optional):
   - ASIN
   - FNSKU
7. Set status (Active/Inactive)
8. Click "Create Product"
**Expected Result**: Product created and appears in table
**Affects**: Available for Purchase Orders, Inventory

---

### J2: Add SKU Variant
**Goal**: Create a variant SKU for an existing product
**Preconditions**: Product exists
**Steps**:
1. Navigate to Catalog → Products
2. Click product row to open detail panel
3. In SKU Variants section, click "Add SKU"
4. Fill variant details:
   - SKU code (unique)
   - Condition (New, Refurbished, etc.)
   - ASIN, FNSKU, UPC, EAN (optional)
5. Use "Inherit" buttons to copy from default SKU
6. Optionally set as default SKU
7. Click "Add SKU"
**Expected Result**: Variant SKU added to product
**Affects**: Available for tracking in Inventory

---

### J3: Edit Product Details
**Goal**: Update product information
**Preconditions**: Product exists
**Steps**:
1. Navigate to Catalog → Products
2. Click product row to open detail panel
3. Click "Edit" button
4. Modify fields as needed:
   - Name, description
   - Unit cost
   - Supplier link
   - Amazon identifiers
5. Click "Save Changes"
**Expected Result**: Product updated with new information
**Affects**: Reflected in POs, Inventory displays

---

### J4: View Stock Breakdown
**Goal**: See where product stock is located
**Preconditions**: Product has stock in system
**Steps**:
1. Navigate to Catalog → Products
2. Find product row
3. Click on stock quantity cell
4. View stock breakdown popover:
   - Quantity per location
   - Available vs reserved
   - Location type badges
**Expected Result**: User sees stock distribution across locations
**Affects**: None (read-only)
