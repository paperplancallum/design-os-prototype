# User Journeys

This directory contains comprehensive user journey documentation for InventoryOps, designed for:
- **Human review** of expected application behaviors
- **Automation testing** with Playwright or similar frameworks
- **Test coverage tracking** across all features

---

## Directory Structure

```
user-journeys/
├── README.md                    # This file
├── user-journeys.json           # Machine-readable master file
│
├── core-flows/                  # End-to-end business processes
│   ├── procurement-flow.md      # Supplier → Product → PO → Inspection → Payment
│   ├── fulfillment-flow.md      # Inventory → Transfer → Amazon Receiving
│   └── replenishment-flow.md    # Intelligence → Suggestions → Action
│
└── sections/                    # Per-section journeys
    ├── dashboard.md
    ├── catalog.md
    ├── suppliers.md
    ├── purchase-orders.md
    ├── inventory.md
    ├── inventory-intelligence.md
    ├── transfers.md
    ├── inspections.md
    ├── invoices-and-payments.md
    ├── supplier-invoices.md
    ├── locations.md
    ├── documents.md
    ├── activity-log.md
    ├── inbox.md
    └── settings.md
```

---

## Journey Format

### Markdown Files

Each journey follows this structure:

```markdown
### J1: Journey Name
**Goal**: What the user wants to accomplish
**Preconditions**: What must exist before starting
**Steps**:
1. Navigate to [Section]
2. Click [Button]
3. Fill [Field] with [Value Type]
4. Submit
**Expected Result**: What should happen
**Affects**: Other sections/entities impacted
```

### JSON Format

The `user-journeys.json` file provides machine-readable journey definitions:

```json
{
  "id": "journey-id",
  "name": "Human-readable name",
  "goal": "What user accomplishes",
  "preconditions": ["condition-1", "condition-2"],
  "steps": [
    { "action": "navigate", "target": "/path" },
    { "action": "click", "target": "button:Button Text" },
    { "action": "input", "target": "field-name", "valueType": "string" },
    { "action": "select", "target": "dropdown-name", "valueType": "option-id" }
  ],
  "expectedResult": "Description of success",
  "affects": ["section-1", "section-2"]
}
```

### Action Types

| Action | Description | Target Format |
|--------|-------------|---------------|
| `navigate` | Go to URL | `/path` or `section:name` |
| `click` | Click element | `button:Text`, `link:Text`, `row:id` |
| `input` | Type into field | Field name or label |
| `select` | Choose from dropdown | Dropdown name |
| `check` | Toggle checkbox | Checkbox name |
| `upload` | Upload file | File input name |
| `wait` | Wait for condition | Element or text to appear |
| `assert` | Verify state | Condition to check |

### Value Types

| Type | Description |
|------|-------------|
| `string` | Free text input |
| `number` | Numeric value |
| `date` | Date picker value |
| `email` | Email address |
| `supplier-id` | Reference to supplier |
| `product-id` | Reference to product |
| `location-id` | Reference to location |

---

## Using with Playwright

The JSON format can be converted to Playwright tests:

```typescript
import { test, expect } from '@playwright/test';
import journeys from './user-journeys.json';

for (const journey of journeys.sections['purchase-orders'].journeys) {
  test(journey.name, async ({ page }) => {
    for (const step of journey.steps) {
      switch (step.action) {
        case 'navigate':
          await page.goto(step.target);
          break;
        case 'click':
          const [type, text] = step.target.split(':');
          await page.getByRole(type, { name: text }).click();
          break;
        case 'input':
          await page.getByLabel(step.target).fill(testData[step.valueType]);
          break;
        // ... more cases
      }
    }
  });
}
```

---

## Coverage Summary

| Category | Count |
|----------|-------|
| Core Flows | 3 |
| Sections | 15 |
| Total Journeys | ~45 |

### Sections Covered

1. Dashboard - 3 journeys
2. Catalog - 4 journeys
3. Suppliers - 3 journeys
4. Purchase Orders - 5 journeys
5. Inventory - 4 journeys
6. Inventory Intelligence - 4 journeys
7. Transfers - 4 journeys
8. Inspections - 4 journeys
9. Invoices & Payments - 3 journeys
10. Supplier Invoices - 3 journeys
11. Locations - 3 journeys
12. Documents - 3 journeys
13. Activity Log - 2 journeys
14. Inbox - 3 journeys
15. Settings - 4 journeys
