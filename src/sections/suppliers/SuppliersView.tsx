import { useState, useMemo } from 'react'
import data from '@/../product/sections/suppliers/data.json'
import locationsData from '@/../product/sections/locations/data.json'
import { SuppliersView } from './components/SuppliersView'
import { SupplierForm } from './components/SupplierForm'
import type { Supplier, FactoryLocationOption } from '@/../product/sections/suppliers/types'

export default function SuppliersViewPreview() {
  const [showForm, setShowForm] = useState(false)
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null)

  // Filter locations to only factories for the dropdown
  const factoryLocations = useMemo<FactoryLocationOption[]>(() => {
    return locationsData.locations
      .filter((loc) => loc.type === 'factory')
      .map((loc) => ({
        id: loc.id,
        name: loc.name,
        city: loc.city,
        country: loc.country,
      }))
  }, [])

  const handleEditSupplier = (id: string) => {
    const supplier = (data.suppliers as Supplier[]).find(s => s.id === id)
    if (supplier) {
      setEditingSupplier(supplier)
      setShowForm(true)
    }
  }

  const handleCreateSupplier = () => {
    setEditingSupplier(null)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingSupplier(null)
  }

  return (
    <>
      <SuppliersView
        suppliers={data.suppliers as Supplier[]}
        onViewSupplier={(id) => console.log('View supplier:', id)}
        onEditSupplier={handleEditSupplier}
        onDeleteSupplier={(id) => console.log('Delete supplier:', id)}
        onCreateSupplier={handleCreateSupplier}
      />

      {showForm && (
        <SupplierForm
          supplier={editingSupplier || undefined}
          factoryLocations={factoryLocations}
          onSubmit={(formData) => {
            console.log('Submit supplier:', formData)
            handleCloseForm()
          }}
          onCancel={handleCloseForm}
        />
      )}
    </>
  )
}
