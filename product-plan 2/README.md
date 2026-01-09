# InventoryOps — Export Package

This package contains everything needed to implement **InventoryOps**, an operations management system for Amazon FBA businesses.

## Quick Start

### Option 1: Full Implementation (One Session)

1. Open `prompts/one-shot-prompt.md`
2. Copy the prompt to your coding assistant
3. Attach `product-overview.md` and `instructions/one-shot-instructions.md`
4. Provide the `shell/` and `sections/` folders
5. Answer the setup questions and let the assistant build

### Option 2: Incremental Implementation (Milestone by Milestone)

1. Start with `prompts/section-prompt.md` template
2. Follow milestones in `instructions/incremental/`:
   - `01-foundation.md` — Shell, navigation, design system
   - `02-catalog.md` — Products & suppliers
   - `03-purchase-orders.md` — PO tracking
   - `04-inventory.md` — Batch pipeline
   - `05-costs-and-payments.md` — Expense tracking
   - `06-inspections.md` — QC management

## Package Contents

```
product-plan/
├── README.md                    ← You are here
├── product-overview.md          ← Product description
│
├── prompts/                     ← Ready-to-use prompts
│   ├── one-shot-prompt.md       ← Full implementation prompt
│   └── section-prompt.md        ← Incremental prompt template
│
├── instructions/                ← Implementation guides
│   ├── one-shot-instructions.md ← All milestones combined
│   └── incremental/             ← Step-by-step guides
│       ├── 01-foundation.md
│       ├── 02-catalog.md
│       ├── 03-purchase-orders.md
│       ├── 04-inventory.md
│       ├── 05-costs-and-payments.md
│       └── 06-inspections.md
│
├── design-system/               ← Design tokens
│   ├── tokens.css               ← CSS custom properties
│   ├── tailwind-colors.md       ← Color usage guide
│   └── fonts.md                 ← Typography setup
│
├── data-model/                  ← Type definitions
│   ├── README.md                ← Entity documentation
│   └── types.ts                 ← Complete TypeScript types
│
├── shell/                       ← Application shell
│   ├── README.md                ← Shell documentation
│   ├── AppShell.tsx
│   ├── MainNav.tsx
│   ├── UserMenu.tsx
│   └── index.ts
│
└── sections/                    ← Section components
    ├── catalog/
    │   ├── README.md
    │   ├── tests.md
    │   ├── types.ts
    │   ├── data.json
    │   ├── Catalog.tsx
    │   ├── ProductsTable.tsx
    │   ├── SuppliersTable.tsx
    │   └── index.ts
    │
    ├── purchase-orders/
    │   ├── README.md
    │   ├── tests.md
    │   ├── types.ts
    │   ├── data.json
    │   ├── PurchaseOrdersView.tsx
    │   ├── POTableRow.tsx
    │   └── index.ts
    │
    ├── inventory/
    │   ├── README.md
    │   ├── tests.md
    │   ├── types.ts
    │   ├── data.json
    │   ├── InventoryView.tsx
    │   ├── PipelineColumn.tsx
    │   ├── BatchCard.tsx
    │   ├── BatchTableRow.tsx
    │   └── index.ts
    │
    ├── costs-and-payments/
    │   ├── README.md
    │   ├── tests.md
    │   ├── types.ts
    │   ├── data.json
    │   ├── CostsPaymentsView.tsx
    │   ├── CostTableRow.tsx
    │   └── index.ts
    │
    └── inspections/
        ├── README.md
        ├── tests.md
        ├── types.ts
        ├── data.json
        ├── InspectionsView.tsx
        ├── InspectionTableRow.tsx
        └── index.ts
```

## Tech Stack

**Required:**
- React 18+
- TypeScript 5+
- Tailwind CSS v4
- lucide-react (icons)

**Recommended:**
- Vite or Next.js (framework)
- React Query (data fetching)
- Supabase or Firebase (backend)

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `indigo` | Buttons, links, active states |
| Secondary | `amber` | Tags, highlights, warnings |
| Neutral | `slate` | Backgrounds, text, borders |
| Heading Font | Inter | Page titles, labels |
| Body Font | Inter | Body text |
| Mono Font | IBM Plex Mono | SKUs, codes, technical |

## Product Sections

| Section | Description |
|---------|-------------|
| **Catalog** | Products and suppliers management |
| **Purchase Orders** | PO creation and tracking |
| **Inventory** | Batch pipeline (ordered → Amazon) |
| **Costs & Payments** | Expense and payment tracking |
| **Inspections** | Quality control management |

## Component Architecture

All section components are **props-based** and **presentation-only**:

```typescript
// Components receive data and callbacks via props
<Catalog
  products={products}
  suppliers={suppliers}
  onCreateProduct={handleCreate}
  onEditProduct={handleEdit}
  // ...
/>
```

You'll need to:
1. Connect your state management
2. Wire up data persistence (API or local)
3. Implement modal components for create/edit flows
4. Add error handling and loading states

## Testing

Each section includes `tests.md` with comprehensive test specifications:
- Display and empty states
- CRUD operations
- Search, filter, sort
- Status transitions
- Responsive behavior
- Edge cases

Use these as acceptance criteria for implementation.

## Support

This package was generated by Design OS. For questions about the product design, refer to the original product specification files.

---

*Generated by Design OS*
