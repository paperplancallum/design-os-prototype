# Milestone 5: Costs & Payments

## Objective

Implement the Costs & Payments section for tracking expenses and calculating landed cost.

## Prerequisites

- Milestone 3 (Purchase Orders) — costs link to POs
- Milestone 4 (Inventory) — costs link to batches

## Source Files

From `sections/costs-and-payments/`:
- `CostsPaymentsView.tsx` — Main section
- `CostTableRow.tsx` — Table row with expandable payments
- `types.ts` — TypeScript interfaces
- `data.json` — Sample data
- `tests.md` — Test specifications

## Tasks

### 1. Copy Components

```
src/
  sections/
    costs-and-payments/
      CostsPaymentsView.tsx
      CostTableRow.tsx
      types.ts
      index.ts
```

### 2. Create Costs Page

```typescript
import { CostsPaymentsView } from '@/sections/costs-and-payments'

export default function CostsPage() {
  return (
    <CostsPaymentsView
      costs={costs}
      costTypes={costTypes}
      summary={calculateSummary(costs)}
      onViewCost={handleViewCost}
      onEditCost={handleEditCost}
      onDeleteCost={handleDeleteCost}
      onAddCost={handleAddCost}
      onRecordPayment={handleRecordPayment}
      onViewLinkedEntity={handleViewLinkedEntity}
      onViewLandedCost={handleViewLandedCost}
    />
  )
}
```

### 3. Auto-Create Costs from POs

When a PO is confirmed, create associated product cost:
```typescript
const createCostFromPO = (po: PurchaseOrder) => ({
  id: crypto.randomUUID(),
  date: po.orderDate,
  description: `Product cost - ${po.poNumber}`,
  type: 'product',
  linkedEntityType: 'purchase-order',
  linkedEntityId: po.id,
  linkedEntityName: po.poNumber,
  amount: po.total,
  paidAmount: 0,
  balance: po.total,
  status: 'unpaid',
  paymentSchedule: parsePaymentTerms(po.paymentTerms, po.total),
  payments: [],
  notes: ''
})
```

### 4. Payment Schedule Parser

Parse payment terms into schedule:
```typescript
const parsePaymentTerms = (terms: string, total: number) => {
  // Example: "30% deposit, 70% before shipping"
  if (terms.includes('30% deposit')) {
    return [
      {
        id: crypto.randomUUID(),
        description: '30% Deposit',
        percentage: 30,
        amount: total * 0.3,
        dueDate: calculateDueDate(0), // Due immediately
        paidDate: null,
        paidAmount: 0
      },
      {
        id: crypto.randomUUID(),
        description: '70% Before Shipping',
        percentage: 70,
        amount: total * 0.7,
        dueDate: calculateDueDate(30), // 30 days
        paidDate: null,
        paidAmount: 0
      }
    ]
  }
  // ... other patterns
}
```

### 5. Record Payment

```typescript
const recordPayment = (costId: string, payment: {
  amount: number
  method: string
  reference: string
  scheduleItemId?: string
}) => {
  setCosts(costs.map(cost => {
    if (cost.id !== costId) return cost

    const newPayment = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      ...payment
    }

    const newPaidAmount = cost.paidAmount + payment.amount
    const newBalance = cost.amount - newPaidAmount

    return {
      ...cost,
      paidAmount: newPaidAmount,
      balance: newBalance,
      status: newBalance === 0 ? 'paid' : newBalance < cost.amount ? 'partial' : 'unpaid',
      payments: [...cost.payments, newPayment],
      // Update schedule item if specified
      paymentSchedule: cost.paymentSchedule.map(item =>
        item.id === payment.scheduleItemId
          ? { ...item, paidDate: new Date().toISOString(), paidAmount: payment.amount }
          : item
      )
    }
  }))
}
```

### 6. Calculate Financial Summary

```typescript
const calculateSummary = (costs: Cost[]): FinancialSummary => {
  const now = new Date()
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

  return {
    totalCosts: costs.reduce((sum, c) => sum + c.amount, 0),
    totalPaid: costs.reduce((sum, c) => sum + c.paidAmount, 0),
    outstanding: costs.reduce((sum, c) => sum + c.balance, 0),
    upcomingThisWeek: costs
      .flatMap(c => c.paymentSchedule)
      .filter(item =>
        !item.paidDate &&
        new Date(item.dueDate) <= weekFromNow
      )
      .reduce((sum, item) => sum + item.amount, 0),
    overdueCount: costs.filter(c => c.status === 'overdue').length
  }
}
```

### 7. Overdue Detection

Check for overdue costs:
```typescript
const updateOverdueStatus = (costs: Cost[]) => {
  const now = new Date()
  return costs.map(cost => {
    if (cost.status === 'paid') return cost

    const hasOverdueScheduleItem = cost.paymentSchedule.some(
      item => !item.paidDate && new Date(item.dueDate) < now
    )

    return {
      ...cost,
      status: hasOverdueScheduleItem ? 'overdue' : cost.status
    }
  })
}
```

### 8. Landed Cost Calculation

Calculate per-unit landed cost:
```typescript
const calculateLandedCost = (productId: string) => {
  // Get all batches for this product
  const productBatches = batches.filter(b => b.productId === productId)
  const batchIds = productBatches.map(b => b.id)

  // Get all related costs
  const productCosts = costs.filter(c =>
    // Direct batch costs
    (c.linkedEntityType === 'batch' && batchIds.includes(c.linkedEntityId)) ||
    // PO costs (need to distribute by quantity)
    (c.linkedEntityType === 'purchase-order' && /* batch's PO matches */) ||
    // Shipment costs (distribute by quantity in shipment)
    (c.linkedEntityType === 'shipment' && /* batch's shipment matches */)
  )

  const totalUnits = productBatches.reduce((sum, b) => sum + b.quantity, 0)
  const totalCost = productCosts.reduce((sum, c) => sum + c.amount, 0)

  return {
    productId,
    totalUnits,
    totalCost,
    perUnitCost: totalCost / totalUnits,
    breakdown: productCosts.map(c => ({
      description: c.description,
      amount: c.amount,
      type: c.type
    }))
  }
}
```

### 9. Database Schema

```sql
CREATE TABLE costs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  description TEXT NOT NULL,
  type VARCHAR(30) NOT NULL,
  linked_entity_type VARCHAR(30) NOT NULL,
  linked_entity_id UUID NOT NULL,
  linked_entity_name VARCHAR(255),
  amount DECIMAL(12, 2) NOT NULL,
  paid_amount DECIMAL(12, 2) DEFAULT 0,
  balance DECIMAL(12, 2) NOT NULL,
  status VARCHAR(20) DEFAULT 'unpaid',
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE payment_schedule (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cost_id UUID REFERENCES costs(id) ON DELETE CASCADE,
  description VARCHAR(255) NOT NULL,
  percentage DECIMAL(5, 2),
  amount DECIMAL(12, 2) NOT NULL,
  due_date DATE NOT NULL,
  paid_date DATE,
  paid_amount DECIMAL(12, 2) DEFAULT 0
);

CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cost_id UUID REFERENCES costs(id) ON DELETE CASCADE,
  schedule_item_id UUID REFERENCES payment_schedule(id),
  date DATE NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  method VARCHAR(50),
  reference VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Verification

- [ ] Financial summary cards display correct values
- [ ] Cost table shows all columns
- [ ] Type badges display correct colors
- [ ] Status badges display correct colors/indicators
- [ ] Expandable rows show payment schedule
- [ ] Expandable rows show payment history
- [ ] Add cost works with entity linking
- [ ] Record payment updates cost correctly
- [ ] Overdue detection works
- [ ] Landed cost calculation is accurate
- [ ] Filters and search work

## Next Milestone

Once Costs & Payments is complete, proceed to **Milestone 6: Inspections**.
