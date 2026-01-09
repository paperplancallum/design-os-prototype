# Data Model

## Overview

InventoryOps uses a relational data model designed to track Amazon FBA inventory from purchase order through to Amazon fulfillment, with full cost allocation and quality control tracking.

## Core Entities

### Product
A SKU you sell on Amazon. Contains core product details, Amazon identifiers (ASIN, FNSKU), and pricing information.

**Key fields:** `id`, `sku`, `name`, `unitCost`, `supplierId`, `stockLevel`, `asin`, `fnsku`, `status`

### Supplier
A manufacturer or vendor you purchase from. Contains contact information and any supplier-specific details.

**Key fields:** `id`, `name`, `contactName`, `contactEmail`, `country`, `productCount`, `leadTimeDays`, `paymentTerms`

### PurchaseOrder
An order placed with a supplier, containing one or more products with quantities ordered. Tracks order status and expected dates.

**Key fields:** `id`, `poNumber`, `supplierId`, `status`, `orderDate`, `expectedDate`, `receivedDate`, `lineItems[]`, `total`

**Statuses:** `draft`, `sent`, `confirmed`, `partially-received`, `received`, `cancelled`

### Shipment
A physical movement of goods (container, air freight, etc.) with its own logistics and costs. Can contain units from one or multiple purchase orders.

**Key fields:** `id`, `trackingNumber`, `carrier`, `shipDate`, `eta`, `actualArrival`, `costs`

### Batch
A trackable lot of units for a specific product, linking a PurchaseOrder to a Shipment. This is the core unit for FIFO tracking and moves through pipeline stages.

**Key fields:** `id`, `sku`, `productName`, `quantity`, `stage`, `poNumber`, `shipmentId`, `unitCost`, `totalCost`

**Pipeline stages:** `ordered` → `factory` → `inspected` → `in-transit` → `warehouse` → `amazon`

### Cost
An expense record that can be linked to a PurchaseOrder (product cost), Shipment (freight, duties), or Batch (inspection). Used to calculate true landed cost per unit.

**Key fields:** `id`, `date`, `description`, `type`, `linkedEntityType`, `linkedEntityId`, `amount`, `paidAmount`, `balance`, `status`

**Cost types:** `product`, `shipping`, `duties`, `inspection`, `storage`

### Payment
A payment made toward a cost. Tracks payment date, amount, and method.

**Key fields:** `id`, `date`, `amount`, `method`, `reference`, `scheduleItemId`

### Inspection
A quality control record tied to a batch. Contains inspection results, defect rates, and pass/fail decisions.

**Key fields:** `id`, `batchId`, `scheduledDate`, `completedDate`, `status`, `sampleSize`, `defectRate`, `result`, `defects[]`

**Statuses:** `scheduled`, `in-progress`, `passed`, `failed`, `pending-rework`, `re-inspection`

## Relationships

```
Product ←→ Supplier (many-to-many via supplierId)
    │
    └─→ PurchaseOrder (via lineItems)
              │
              └─→ Batch ─→ Shipment
                    │
                    ├─→ Cost (product, inspection)
                    │     └─→ Payment
                    │
                    └─→ Inspection
                          └─→ ReworkRequest

Shipment ─→ Cost (shipping, duties)
              └─→ Payment
```

## Implementation Notes

- **FIFO Tracking**: Batches maintain their creation order. When selling, consume from oldest batches first.
- **Landed Cost**: Sum all costs linked to a batch's PO, shipment, and the batch itself, then divide by quantity.
- **Stage History**: Each batch maintains a full history of stage transitions with timestamps.
- **Amazon Reconciliation**: Compare batch quantities against Amazon inventory data to flag discrepancies.
