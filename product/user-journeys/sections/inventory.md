# Inventory User Journeys

## Overview
The Inventory section tracks batch quantities across locations, supports multi-select transfers, and reconciles with Amazon inventory.

---

## Journeys

### J1: View Inventory by Product
**Goal**: See stock levels organized by product
**Preconditions**: Products with stock exist
**Steps**:
1. Navigate to Inventory
2. Select "Product" tab (default)
3. Use search to find specific product
4. Or filter by brand
5. View table showing:
   - Product name/SKU
   - Total stock
   - Stock by location type
6. Click row to expand batch details
**Expected Result**: User sees product-level stock summary
**Affects**: None (read-only)

---

### J2: View Inventory by Location
**Goal**: See stock levels at a specific location
**Preconditions**: Locations with stock exist
**Steps**:
1. Navigate to Inventory
2. Select "Location" tab
3. View location list with stock totals
4. Click location to expand
5. See products and quantities at that location
**Expected Result**: User sees location-level stock breakdown
**Affects**: None (read-only)

---

### J3: Initiate Multi-Select Transfer
**Goal**: Move selected stock items to another location
**Preconditions**: Stock exists at source location
**Steps**:
1. Navigate to Inventory → Product or Location view
2. Check boxes on rows to select items
3. Transfer bar appears at bottom
4. Review selected quantities
5. Click "Initiate Transfer"
6. Transfer form opens with pre-selected items
7. Complete transfer form (see Transfers section)
**Expected Result**: User directed to Transfer form with items pre-filled
**Affects**: Creates draft transfer

---

### J4: Map Amazon SKU
**Goal**: Link Amazon ASIN to internal SKU
**Preconditions**: Amazon account connected, unmapped items exist
**Steps**:
1. Navigate to Inventory
2. Select "Amazon" tab
3. View synced Amazon inventory
4. Find item with "Unmapped" status
5. Click "Map" button
6. In modal, search/select internal SKU
7. Confirm mapping
**Expected Result**: Amazon item linked to internal SKU
**Affects**: Enables reconciliation, Intelligence suggestions
