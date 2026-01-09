# Suppliers

## Overview

Manage your vendor relationships with manufacturers and suppliers. Each supplier has contact information, lead times, and payment terms. Suppliers are referenced by Products (via supplierId) and Purchase Orders (vendor for each order). This is foundational reference data that enables tracking where your inventory comes from.

## User Flows

### View All Suppliers
1. User navigates to Suppliers page
2. System displays list of all suppliers with key metrics
3. User can search by name, contact, email, or country
4. User can sort by any column
5. User can see which products each supplier provides

### Add New Supplier
1. User clicks "Add Supplier" button
2. Form opens with fields for:
   - Company name (required)
   - Country (required)
   - Contact name, email, phone
   - Lead time in days
   - Payment terms
   - Notes
3. User fills required fields and submits
4. Supplier is created

### Edit Supplier
1. User clicks edit on a supplier row
2. Form opens pre-filled with supplier data
3. User modifies fields and saves
4. Supplier is updated

### Delete Supplier
1. User clicks delete on a supplier row
2. System shows confirmation (warns if supplier has products)
3. User confirms deletion
4. Supplier is removed (or blocked if has active products)

## UI Requirements

### Page Header
- Title: "Suppliers"
- Subtitle: "Manage your vendor relationships"
- "Add Supplier" primary action button

### Stats Bar
- Total Suppliers count
- Countries represented
- Average Lead Time (days)
- Total Products across all suppliers

### Search
- Search input: filter by name, contact name, email, or country

### Suppliers Table
Columns:
- Name (clickable to view details)
- Contact (name + email)
- Country
- Products (count badge)
- Lead Time (X days)
- Payment Terms
- Actions (Edit, Delete menu)

### Supplier Form (Add/Edit)
Side panel with sections:
- **Company Info**: Name, Country
- **Contact**: Name, Email, Phone
- **Terms**: Lead Time (days), Payment Terms
- **Notes**: Free text area
- **Actions**: Cancel, Save/Add button

### Empty State
- Icon: Building
- Title: "No suppliers yet"
- Description: "Add your first supplier to start tracking your vendor relationships"
- CTA: "Add Supplier" button

## Data Model

### Supplier
- id: string
- name: string
- contactName: string
- contactEmail: string
- contactPhone: string (optional)
- country: string
- productCount: number (computed)
- leadTimeDays: number
- paymentTerms: string
- notes: string (optional)
