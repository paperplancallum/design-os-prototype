# Suppliers User Journeys

## Overview
The Suppliers section manages vendor relationships, including contact information, lead times, payment terms, and factory locations.

---

## Journeys

### J1: Add Supplier
**Goal**: Create a new supplier with auto-created factory location
**Preconditions**: None
**Steps**:
1. Navigate to Suppliers
2. Click "Add Supplier" button
3. Fill Company Info:
   - Company name (required)
   - Country (required)
4. Note: Factory Location section shows "A factory location will be automatically created"
5. Fill Contact details:
   - Contact name
   - Email
   - Phone
6. Set Terms:
   - Lead time (days)
   - Select payment terms template
   - View milestone preview
7. Add notes (optional)
8. Click "Add Supplier"
**Expected Result**: Supplier created, factory location auto-created in Locations
**Affects**: Locations (new factory), available in Catalog for products

---

### J2: Edit Supplier
**Goal**: Update supplier information
**Preconditions**: Supplier exists
**Steps**:
1. Navigate to Suppliers
2. Find supplier in table (search/filter)
3. Click row menu → "Edit"
4. Modify fields as needed:
   - Contact information
   - Lead time
   - Payment terms
   - Notes
5. Click "Save Changes"
**Expected Result**: Supplier updated
**Affects**: Reflected in linked POs, products

---

### J3: Link Factory Location
**Goal**: Associate existing factory with supplier
**Preconditions**: Supplier exists, factory locations exist
**Steps**:
1. Navigate to Suppliers
2. Click supplier row to edit
3. In Factory Location section:
   - If linked: shows current factory with "Change" button
   - If not linked: shows dropdown
4. Select factory location from dropdown
5. Save changes
**Expected Result**: Supplier linked to factory location
**Affects**: Bi-directional link visible in Locations
