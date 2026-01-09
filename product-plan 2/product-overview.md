# InventoryOps — Product Overview

## Summary

An operations management system for Amazon FBA businesses that tracks inventory from purchase order through to Amazon, with full cost allocation, batch tracking, and quality control.

## Problems Solved

1. **Tracking inventory across stages** — Track each batch through configurable stages (ordered → at factory → inspected → in transit → at warehouse → at Amazon) with real-time visibility into what's where.

2. **Managing supplier orders** — Centralized PO management with supplier details, order status, expected dates, and linked documentation.

3. **Quality control tracking** — Record post-production inspection results, defect rates, and pass/fail decisions tied to specific batches.

4. **True landed cost calculation** — Capture all costs (PO, shipping, inspections, duties) and automatically distribute them across units to get accurate per-unit landed cost.

5. **FIFO batch tracking** — First-in-first-out inventory tracking so you know which batch is selling and can trace issues back to specific orders.

6. **Amazon reconciliation** — Compare your internal records against Amazon FBA inventory to catch discrepancies.

## Planned Sections

1. **Catalog** — Manage your products (SKUs) and suppliers as the foundational data everything else references.

2. **Purchase Orders** — Create and track POs with supplier details, expected dates, and order status.

3. **Inventory** — Track batches through pipeline stages (ordered → factory → inspected → in transit → warehouse → Amazon) with FIFO logic and Amazon reconciliation.

4. **Costs & Payments** — Record all costs (PO, shipping, inspections, duties), track payments, and calculate true landed cost per unit.

5. **Inspections** — Log post-production QC results, defect rates, and pass/fail decisions tied to specific batches.

## Data Model

**Core Entities:**
- Product — SKU with Amazon identifiers (ASIN, FNSKU) and pricing
- Supplier — Manufacturer/vendor with contact info
- PurchaseOrder — Order placed with supplier, tracks status and dates
- Shipment — Physical movement of goods with logistics and costs
- Batch — Trackable lot linking PO to Shipment, moves through pipeline stages
- Cost — Expense record linked to PO, Shipment, or Batch
- Payment — Payment made toward a cost
- Inspection — QC record tied to a batch

**Key Relationships:**
- Product ↔ Supplier (many-to-many)
- Supplier → PurchaseOrders
- PurchaseOrder → Batches → Shipment
- Cost → PurchaseOrder | Shipment | Batch
- Inspection → Batch

## Design System

**Colors:**
- Primary: `indigo` — Buttons, links, key accents
- Secondary: `amber` — Tags, highlights, secondary elements
- Neutral: `slate` — Backgrounds, text, borders

**Typography:**
- Heading: Inter
- Body: Inter
- Mono: IBM Plex Mono

## Implementation Sequence

Build this product in milestones:

1. **Foundation** — Set up design tokens, data model types, and application shell
2. **Catalog** — Products and suppliers management (foundational data)
3. **Purchase Orders** — PO creation and tracking
4. **Inventory** — Pipeline stages and batch tracking
5. **Costs & Payments** — Cost allocation and landed cost calculation
6. **Inspections** — QC records and defect tracking

Each milestone has a dedicated instruction document in `product-plan/instructions/incremental/`.
