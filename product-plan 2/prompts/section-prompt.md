# Section-by-Section Implementation Prompt Template

Use this template when implementing one section at a time. Copy, fill in the `[SECTION]` placeholders, and paste to your coding assistant.

---

## Prompt Template

I need you to implement the **[SECTION NAME]** section for an application called **InventoryOps** — an operations management system for Amazon FBA businesses.

### Context

[If this is not the first section, provide context about what's already built]

The application already has:
- Application shell with sidebar navigation
- [List other completed sections]

### Section Overview

[Copy the relevant section overview from the README]

### Implementation Materials

I'm providing you with:

1. **`product-overview.md`** — Full product context
2. **`instructions/incremental/[NN]-[section-id].md`** — Step-by-step instructions
3. **`sections/[section-id]/README.md`** — Section documentation
4. **`sections/[section-id]/types.ts`** — TypeScript interfaces
5. **`sections/[section-id]/data.json`** — Sample data
6. **`sections/[section-id]/tests.md`** — Test specifications
7. **`sections/[section-id]/[Components].tsx`** — UI components

### What I Need

1. Create the page/route for this section
2. Integrate the provided components
3. Wire up state management
4. Implement CRUD operations
5. Add any modals needed for create/edit flows
6. Test against the provided test cases

### Technical Requirements

- React 18+, TypeScript 5+
- Tailwind CSS v4
- lucide-react for icons
- [Your state management solution]
- [Your data persistence solution]

Please implement this section and let me know when it's ready for testing.

---

## Example: Catalog Section

I need you to implement the **Catalog** section for an application called **InventoryOps** — an operations management system for Amazon FBA businesses.

### Context

The application already has:
- Application shell with sidebar navigation
- Routing configured for all sections

### Section Overview

The Catalog section manages products (SKUs) and suppliers as foundational data. It provides two tabbed views — Products and Suppliers — with rich list displays, quick add/edit via modal forms, and bulk operations.

### Implementation Materials

I'm providing you with:
- `product-overview.md`
- `instructions/incremental/02-catalog.md`
- `sections/catalog/README.md`
- `sections/catalog/types.ts`
- `sections/catalog/data.json`
- `sections/catalog/tests.md`
- `sections/catalog/Catalog.tsx`
- `sections/catalog/ProductsTable.tsx`
- `sections/catalog/SuppliersTable.tsx`

### What I Need

1. Create `/catalog` route
2. Integrate Catalog, ProductsTable, SuppliersTable components
3. Wire up local state or API calls
4. Implement Add Product modal
5. Implement Edit Product modal
6. Implement Add Supplier modal
7. Implement Edit Supplier modal
8. Implement delete confirmation
9. Test against tests.md specifications

---

## Milestone Order

Use these prompts in sequence:

1. **Milestone 1: Foundation** — Use `01-foundation.md`
2. **Milestone 2: Catalog** — Use `02-catalog.md`
3. **Milestone 3: Purchase Orders** — Use `03-purchase-orders.md`
4. **Milestone 4: Inventory** — Use `04-inventory.md`
5. **Milestone 5: Costs & Payments** — Use `05-costs-and-payments.md`
6. **Milestone 6: Inspections** — Use `06-inspections.md`
