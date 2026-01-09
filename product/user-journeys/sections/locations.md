# Locations User Journeys

## Overview
The Locations section manages physical locations in the supply chain network, including factories, warehouses, 3PLs, and Amazon fulfillment centers.

---

## Journeys

### J1: Add Location
**Goal**: Create a new location in the network
**Preconditions**: None
**Steps**:
1. Navigate to Locations
2. Click "Add Location" button
3. Fill Basic Information:
   - Location name
   - Select type (Factory, Warehouse, 3PL, Amazon FBA, Amazon AWD, Port, Customs)
4. Fill Address:
   - Street address
   - City, State/Province
   - Country, Postal code
5. Fill Contact Information:
   - Contact name
   - Email, Phone
6. Add notes (optional)
7. Click "Add Location"
**Expected Result**: Location created and appears in table
**Affects**: Available in Transfers, Inventory

---

### J2: Edit Location
**Goal**: Update location details
**Preconditions**: Location exists
**Steps**:
1. Navigate to Locations
2. Find location (search or filter by type)
3. Click row menu → "Edit"
4. Modify fields as needed
5. Click "Save Changes"
**Expected Result**: Location updated
**Affects**: Reflected in linked transfers, suppliers

---

### J3: Toggle Location Status
**Goal**: Activate or deactivate a location
**Preconditions**: Location exists
**Steps**:
1. Navigate to Locations
2. Find location row
3. Click status badge (Active/Inactive)
4. Confirm toggle
**Expected Result**: Location status changes
**Affects**: Inactive locations hidden from dropdowns
