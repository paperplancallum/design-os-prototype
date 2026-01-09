# Locations

## Overview

Manage the physical locations in your supply chain network. Locations include factories (where products are manufactured), warehouses (your own storage), 3PL facilities (third-party logistics), Amazon FBA and AWD centers, ports, and customs facilities. Each location stores address details, contact information, and operational status. Locations are referenced by Transfers (source/destination) and Inventory (where stock is held).

## User Flows

### View All Locations
1. User navigates to Locations page
2. System displays list of all locations with type badges
3. User can filter by location type (Factory, Warehouse, 3PL, Amazon FBA, etc.)
4. User can search by name, city, or country
5. User can toggle between active/inactive locations

### Add New Location
1. User clicks "Add Location" button
2. Form opens with fields for:
   - Location name (required)
   - Location type (required) - selectable chips/buttons
   - Address fields (street, city, state, country, postal code)
   - Contact info (name, email, phone)
   - Notes
3. User fills required fields and submits
4. Location is created as active by default

### Edit Location
1. User clicks edit on a location row
2. Form opens pre-filled with location data
3. User modifies fields and saves
4. Location is updated

### Toggle Location Status
1. User clicks active/inactive toggle on a location
2. System updates location status
3. Inactive locations are excluded from transfer dropdowns

### Delete Location
1. User clicks delete on a location row
2. System shows confirmation (especially if location has transfers)
3. User confirms deletion
4. Location is removed (or marked deleted if referenced)

## UI Requirements

### Page Header
- Title: "Locations"
- Subtitle: "Manage your supply chain network"
- "Add Location" primary action button

### Stats Bar
- Total Locations count
- Active Locations count
- By Type breakdown (Factories, Warehouses, 3PLs, Amazon)

### Filters & Search
- Search input: filter by name, city, country
- Type filter dropdown: All types, Factory, Warehouse, 3PL, Amazon FBA, Amazon AWD, Port, Customs
- Status toggle: All, Active only, Inactive only

### Locations Table
Columns:
- Name (clickable to view details)
- Type (color-coded badge)
- City
- Country
- Contact
- Status (Active/Inactive toggle button)
- Actions (Edit, Delete menu)

### Location Type Badges
- Factory: orange
- Warehouse: blue
- 3PL: purple
- Amazon FBA: amber
- Amazon AWD: yellow
- Port: cyan
- Customs: slate

### Location Form (Add/Edit)
Side panel with sections:
- **Basic Info**: Name, Type (button group)
- **Address**: Street, City, State, Country, Postal Code
- **Contact**: Name, Email, Phone
- **Notes**: Free text area
- **Actions**: Cancel, Save/Add button

### Empty State
- Icon: Map pin
- Title: "No locations yet"
- Description: "Add your first location to start tracking your supply chain network"
- CTA: "Add Location" button

## Data Model

### Location
- id: string
- name: string
- type: LocationType (factory | warehouse | 3pl | amazon-fba | amazon-awd | port | customs)
- address: string
- city: string
- state: string
- country: string (2-letter code)
- postalCode: string
- contactName: string
- contactEmail: string
- contactPhone: string
- notes: string
- isActive: boolean

### LocationType Options
- factory: "Factory"
- warehouse: "Warehouse"
- 3pl: "3PL"
- amazon-fba: "Amazon FBA"
- amazon-awd: "Amazon AWD"
- port: "Port"
- customs: "Customs"
