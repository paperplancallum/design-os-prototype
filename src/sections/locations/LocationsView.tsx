import { useState, useMemo } from 'react'
import data from '@/../product/sections/locations/data.json'
import suppliersData from '@/../product/sections/suppliers/data.json'
import { LocationsView } from './components/LocationsView'
import { LocationForm } from './components/LocationForm'
import type { Location, LocationTypeOption, LinkedSupplierInfo } from '@/../product/sections/locations/types'

export default function LocationsViewPreview() {
  const [showForm, setShowForm] = useState(false)
  const [editingLocation, setEditingLocation] = useState<Location | null>(null)

  // Find supplier linked to the editing location (if it's a factory)
  const linkedSupplier = useMemo<LinkedSupplierInfo | undefined>(() => {
    if (!editingLocation || editingLocation.type !== 'factory') return undefined

    const supplier = suppliersData.suppliers.find(
      (s: { factoryLocationId?: string }) => s.factoryLocationId === editingLocation.id
    )

    if (!supplier) return undefined

    return {
      id: supplier.id,
      name: supplier.name,
      contactName: supplier.contactName,
      country: supplier.country,
    }
  }, [editingLocation])

  const handleEditLocation = (id: string) => {
    const location = (data.locations as Location[]).find(l => l.id === id)
    if (location) {
      setEditingLocation(location)
      setShowForm(true)
    }
  }

  const handleCreateLocation = () => {
    setEditingLocation(null)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingLocation(null)
  }

  return (
    <>
      <LocationsView
        locations={data.locations as Location[]}
        locationTypes={data.locationTypes as LocationTypeOption[]}
        onViewLocation={(id) => console.log('View location:', id)}
        onEditLocation={handleEditLocation}
        onDeleteLocation={(id) => console.log('Delete location:', id)}
        onCreateLocation={handleCreateLocation}
        onToggleActive={(id) => console.log('Toggle active:', id)}
      />

      {showForm && (
        <LocationForm
          location={editingLocation || undefined}
          locationTypes={data.locationTypes as LocationTypeOption[]}
          linkedSupplier={linkedSupplier}
          onSubmit={(formData) => {
            console.log('Submit location:', formData)
            handleCloseForm()
          }}
          onCancel={handleCloseForm}
        />
      )}
    </>
  )
}
