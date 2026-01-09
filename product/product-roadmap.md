# Product Roadmap

## Sections

### 1. Catalog
Manage your products (SKUs) as the foundational inventory items. Each product has Amazon identifiers (ASIN, FNSKU), cost information, and stock levels.

### 2. Suppliers
Manage your vendor relationships with manufacturers and suppliers. Track contact information, lead times, and payment terms. Suppliers are referenced by Products and Purchase Orders.

### 3. Purchase Orders
Create and track POs with supplier details, expected dates, and order status.

### 4. Inventory
Track batches through pipeline stages (ordered → factory → inspected → in transit → warehouse → Amazon) with FIFO logic and Amazon reconciliation.

### 5. Invoices & Payments
View invoices generated from POs, transfers, and inspections. Record payments against invoices and calculate true landed cost per unit.

### 6. Inspections
Log post-production QC results, defect rates, and pass/fail decisions tied to specific batches.

### 7. Transfers
Track the physical movement of batches between named locations (factories, 3PL warehouses, Amazon FBA/AWD centers). Capture carrier details, shipping methods, tracking numbers, costs, customs information, and documents. When transfers complete, batches automatically update their pipeline stage. For Amazon destinations, track receiving status through check-in to closure.

### 8. Locations
Manage the physical locations in your supply chain network. Locations include factories (where products are manufactured), warehouses (your own storage), 3PL facilities (third-party logistics), Amazon FBA and AWD centers, ports, and customs facilities. Locations are referenced by Transfers (source/destination) and Inventory (where stock is held).

### 9. Activity Log
Track and display all changes made by users across the system. Provides a comprehensive audit trail showing who changed what, when, and the before/after values. Essential for compliance, debugging, and understanding system history.

### 10. Magic Links
Enable external stakeholders (suppliers, shipping partners) to interact with your system via secure, tokenized URLs without requiring accounts. Two primary use cases: (1) Supplier Invoice Submission - suppliers submit actual prices for PO line items through a pre-filled form, creating a pending invoice for review and approval; (2) Transfer Document Collection - shipping partners upload required documents (Bill of Lading, Proof of Delivery, Insurance Certificate) that attach automatically to transfers. Links track full lifecycle: created, sent, viewed, submitted, expired.

### 11. Inventory Intelligence
Intelligent inventory planning and replenishment system that analyzes current stock positions, sales forecasts, safety stock thresholds, and shipping routes to generate actionable suggestions for transfers and purchase orders. Features include: shipping routes management (configurable paths between locations with transit times and costs), sales forecasting (manual entry with seasonal multipliers), safety stock rules (minimum thresholds as units or days-of-cover), and a suggestions dashboard showing critical/warning/planned recommendations. When a suggestion is accepted, it pre-fills the Transfer or PO form for review.
