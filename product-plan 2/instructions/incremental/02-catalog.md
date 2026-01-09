# Milestone 2: Catalog

## Objective

Implement the Catalog section for managing products and suppliers.

## Prerequisites

- Milestone 1 (Foundation) completed
- Shell and routing set up

## Source Files

From `sections/catalog/`:
- `Catalog.tsx` — Main section component
- `ProductsTable.tsx` — Products tab content
- `SuppliersTable.tsx` — Suppliers tab content
- `types.ts` — TypeScript interfaces
- `data.json` — Sample data for development
- `tests.md` — Test specifications

## Tasks

### 1. Copy Components

Copy the catalog components to your project:

```
src/
  sections/
    catalog/
      Catalog.tsx
      ProductsTable.tsx
      SuppliersTable.tsx
      types.ts
      index.ts
```

### 2. Create Catalog Page

Create the route handler that wraps the Catalog component:

```typescript
// pages/catalog.tsx or app/catalog/page.tsx
import { Catalog } from '@/sections/catalog'
import catalogData from './data.json' // or fetch from API

export default function CatalogPage() {
  const handleCreateProduct = () => {
    // Open create product modal
  }

  const handleEditProduct = (id: string) => {
    // Open edit product modal
  }

  // ... other handlers

  return (
    <Catalog
      products={catalogData.products}
      suppliers={catalogData.suppliers}
      onCreateProduct={handleCreateProduct}
      onEditProduct={handleEditProduct}
      onArchiveProduct={handleArchiveProduct}
      onDeleteProduct={handleDeleteProduct}
      onImportProducts={handleImportProducts}
      onExportProducts={handleExportProducts}
      onCreateSupplier={handleCreateSupplier}
      onEditSupplier={handleEditSupplier}
      onDeleteSupplier={handleDeleteSupplier}
    />
  )
}
```

### 3. Implement State Management

Choose your state management approach:

**Option A: React Query + API**
```typescript
import { useQuery, useMutation } from '@tanstack/react-query'

const { data: products } = useQuery(['products'], fetchProducts)
const createProduct = useMutation(createProductAPI)
```

**Option B: Local State (for prototyping)**
```typescript
const [products, setProducts] = useState(sampleProducts)

const handleCreateProduct = (product: Product) => {
  setProducts([...products, { ...product, id: crypto.randomUUID() }])
}
```

### 4. Implement Modals

Create modal components for:

- **Add/Edit Product Modal**
  - Fields: SKU, Name, Unit Cost, Supplier (dropdown), ASIN, FNSKU, Status
  - Validation: Required fields, unique SKU

- **Add/Edit Supplier Modal**
  - Fields: Name, Contact Name, Email, Country, Lead Time, Payment Terms
  - Validation: Required fields, valid email

### 5. Implement Bulk Operations

- **Import Products**
  - Parse CSV file
  - Validate rows
  - Show preview with errors
  - Confirm import

- **Export Products**
  - Generate CSV from current (filtered) products
  - Download file

### 6. Database Schema (if using backend)

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  unit_cost DECIMAL(10, 2) NOT NULL,
  supplier_id UUID REFERENCES suppliers(id),
  stock_level INTEGER DEFAULT 0,
  asin VARCHAR(20),
  fnsku VARCHAR(20),
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE suppliers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  contact_name VARCHAR(255),
  contact_email VARCHAR(255),
  country VARCHAR(100),
  lead_time_days INTEGER,
  payment_terms TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## Verification

Use `tests.md` for comprehensive test cases. Key verifications:

- [ ] Products table displays with all columns
- [ ] Tab switching between Products and Suppliers works
- [ ] Search filters products correctly
- [ ] Status filter works
- [ ] Supplier filter works
- [ ] Sorting works on all sortable columns
- [ ] Add Product flow works
- [ ] Edit Product flow works
- [ ] Archive and Delete work
- [ ] Suppliers table displays correctly
- [ ] Add/Edit Supplier works
- [ ] Import/Export buttons trigger handlers
- [ ] Empty states display correctly
- [ ] Responsive layout works on mobile

## Next Milestone

Once Catalog is complete, proceed to **Milestone 3: Purchase Orders**.
