# Settings User Journeys

## Overview
The Settings section provides application-wide configuration including Amazon account connections, brand management, and shipping route configuration.

---

## Journeys

### J1: Connect Amazon Account
**Goal**: Link Seller Central account for inventory sync
**Preconditions**: Amazon Seller Central account exists
**Steps**:
1. Navigate to Settings
2. Select "Amazon Accounts" tab
3. Click "Connect Account"
4. In modal:
   - Enter account name/identifier
   - Click "Authorize"
5. Complete Amazon OAuth flow in popup
6. Select marketplaces to enable
7. Confirm connection
**Expected Result**: Amazon account connected, sync enabled
**Affects**: Inventory → Amazon tab receives data

---

### J2: Manage Brands
**Goal**: Create or edit product brands
**Preconditions**: None
**Steps**:
1. Navigate to Settings
2. Select "Brands" tab
3. To create: Click "Add Brand"
4. Fill details:
   - Brand name
   - Description
   - Logo (optional)
5. Click "Save"
6. To edit: Click existing brand row
**Expected Result**: Brand created/updated
**Affects**: Available in Catalog for products

---

### J3: Configure Shipping Legs
**Goal**: Define shipping segments for routes
**Preconditions**: Locations exist
**Steps**:
1. Navigate to Settings
2. Select "Legs" tab
3. Click "Add Leg"
4. Fill details:
   - Origin location
   - Destination location
   - Carrier/method
   - Transit time (days)
   - Estimated cost
5. Click "Save"
**Expected Result**: Shipping leg created
**Affects**: Available for route composition

---

### J4: Configure Routes
**Goal**: Compose shipping routes from legs
**Preconditions**: Shipping legs exist
**Steps**:
1. Navigate to Settings
2. Select "Routes" tab
3. Click "Add Route"
4. In Route Composer:
   - Select origin location
   - Select destination location
   - Add legs in sequence
   - View auto-calculated totals (time, cost)
5. Optionally mark as default for this pair
6. Click "Save"
**Expected Result**: Route created for use in Intelligence
**Affects**: Inventory Intelligence uses for transfer suggestions
