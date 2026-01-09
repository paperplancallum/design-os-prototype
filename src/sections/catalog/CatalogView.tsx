import { useState } from 'react'
import data from '@/../product/sections/catalog/data.json'
import type { Product, SupplierReference, BrandReference } from '@/../product/sections/catalog/types'
import { Catalog } from './components/Catalog'

export default function CatalogView() {
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null)

  return (
    <Catalog
      products={data.products as Product[]}
      suppliers={data.suppliers as SupplierReference[]}
      brands={data.brands as BrandReference[]}
      selectedBrandId={selectedBrandId}
      onBrandFilterChange={setSelectedBrandId}
      onCreateProduct={() => console.log('Product created')}
      onEditProduct={(id) => console.log('Product edited:', id)}
      onArchiveProduct={(id) => alert(`Archive product: ${id}`)}
      onDeleteProduct={(id) => alert(`Delete product: ${id}`)}
      onImportProducts={() => alert('Import products clicked')}
      onExportProducts={() => alert('Export products clicked')}
    />
  )
}
