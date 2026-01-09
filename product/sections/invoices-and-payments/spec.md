# Invoices & Payments Specification

## Overview
Track all invoices generated from purchase orders, shipments, transfers, and inspections. Invoices are created **manually** from their source entities with conditional enabling—this section provides a central view for managing payment schedules and recording payments. Calculate landed cost per unit by distributing costs across batches.

## Key Concept: Manual Invoice Creation
Invoices are **created manually** from their source entities, not automatically. Each source has a "Create Invoice" button that is conditionally enabled based on the entity's status:

| Source Entity | Invoice Type | Button Enabled When | Notes |
|---------------|--------------|---------------------|-------|
| **Purchase Order** | Product | PO status is `confirmed` or later | Supplier needs deposit to start production |
| **Transfer** | Shipping/Freight | Transfer status is `booked` or later | Payment typically due days after ship sails |
| **Transfer** | Customs/Duties | Transfer customs status is `cleared` | Payment due on customs clearance |
| **Inspection** | Inspection Fee | Inspection is `scheduled` AND agent assigned | Must be paid before inspection begins |

### Invoice Creation Flow
1. User navigates to source entity (PO, Transfer, or Inspection)
2. User clicks "Create Invoice" button (visible when no invoice exists)
3. System pre-populates invoice with:
   - Stakeholder's payment terms template (if configured)
   - Amount from source entity
   - Milestone schedule based on template
4. User confirms or modifies and saves
5. Invoice appears in Invoices & Payments section

## Payment Terms Templates
Reusable templates that define payment schedules with event-driven milestones.

### Available Templates
- **Standard 30/70** — 30% deposit on PO confirmed, 70% after inspection passes
- **30/40/30 Split** — 30% deposit, 40% after inspection, 30% after customs clearance
- **100% Prepay** — Full payment required before production starts
- **Net 30** — Full payment 30 days after shipment departure
- **Inspection Upfront** — Full payment required before inspection begins
- **Shipping Net 7** — Payment due 7 days after ship sails
- **Shipping Net 30** — Payment due 30 days after ship sails
- **Duties on Clearance** — Payment due when goods clear customs

### Milestone Triggers
Each milestone has a trigger event that determines when payment becomes due:
- `po-confirmed` — When PO status becomes confirmed
- `inspection-passed` — When inspection result is pass
- `customs-cleared` — When customs status becomes cleared
- `shipment-departed` — When transfer status becomes in-transit
- `goods-received` — When transfer status becomes delivered
- `upfront` — Due immediately upon invoice creation
- `manual` — User manually triggers payment due

### Stakeholder Configuration
Each stakeholder type can have payment terms configured:
- **Suppliers** — Set in Supplier profile, used for product invoices
- **Shipping Agents** — Set in Shipping Agent profile, used for freight invoices
- **Inspection Agents** — Set in Inspection Agent profile, used for inspection invoices

## User Flows
- View all invoices in a chronological list with filters by type, entity, and payment status
- View invoice details including payment terms and milestone status
- Record payments against invoices (partial or full)
- View upcoming payment schedule with due dates and trigger status
- See financial summary: total invoices, paid, outstanding, overdue
- View landed cost per unit for any product/batch

## UI Requirements

### Invoice List View
- Financial summary cards at top (Total Invoices, Paid, Outstanding, Overdue)
- Filterable invoice list with columns: Date, Description, Type, Linked Entity, Amount, Paid, Balance, Status
- Invoice type badges (Product Cost, Shipping/Freight, Customs/Duties, Inspection, Storage)
- Payment status indicators (Unpaid, Partial, Paid, Overdue)
- Expandable rows showing payment schedule with milestone status

### Invoice Detail View
- Payment schedule showing each milestone:
  - Milestone name and percentage
  - Trigger event and status (pending/triggered/overdue)
  - Due date (calculated when triggered)
  - Payment status
- Payment history
- Record Payment modal for entering payment details

### Source Entity Integration
Each source entity shows invoice status and creation button:
- **PO Detail Panel**: "Create Invoice" button, invoice status badge
- **Transfer Detail Panel**: "Create Freight Invoice" button, invoice status badge
- **Inspection Detail Panel**: "Create Inspection Invoice" button, invoice status badge

## Invoice Categories
- Product Cost (linked to Purchase Order)
- Shipping/Freight (linked to Transfer)
- Customs/Duties (linked to Transfer)
- Inspection Fees (linked to Inspection)
- Storage (linked to Batch or Shipment)

## Configuration
- shell: true
