'use client'

import { useState } from 'react'
import settingsData from '@/../product/sections/settings/data.json'
import type {
  SettingsTab,
  RouteLeg,
  ShippingRoute,
  LegFormData,
  RouteFormData,
  AmazonConnection,
  Brand,
  LocationType,
} from '@/../product/sections/settings/types'
import type {
  ShippingMethodOption,
  LocationReference,
} from '@/../product/sections/inventory-intelligence/types'
import { SettingsView } from './components/SettingsView'
import { LegForm } from './components/LegForm'
import { RouteComposer } from './components/RouteComposer'
import { ConnectAmazonModal, type ConnectAmazonFormData } from './components/ConnectAmazonModal'

export default function SettingsPreview() {
  // Active tab state - default to 'amazon-accounts'
  const [activeTab, setActiveTab] = useState<SettingsTab>('amazon-accounts')

  // Amazon Connections state
  const [amazonConnections, setAmazonConnections] = useState<AmazonConnection[]>(
    settingsData.amazonConnections as AmazonConnection[]
  )

  // Brands state
  const [brands, setBrands] = useState<Brand[]>(settingsData.brands as Brand[])

  // Legs state
  const [legs, setLegs] = useState<RouteLeg[]>(settingsData.legs as RouteLeg[])

  // Routes state
  const [routes, setRoutes] = useState<ShippingRoute[]>(settingsData.routes as ShippingRoute[])

  // Form modal states
  const [showLegForm, setShowLegForm] = useState(false)
  const [editingLeg, setEditingLeg] = useState<RouteLeg | undefined>(undefined)
  const [showRouteComposer, setShowRouteComposer] = useState(false)
  const [editingRoute, setEditingRoute] = useState<ShippingRoute | undefined>(undefined)
  const [showConnectAmazonModal, setShowConnectAmazonModal] = useState(false)

  // Static data
  const locations = settingsData.locations as LocationReference[]
  const shippingMethods = settingsData.shippingMethods as ShippingMethodOption[]

  // ========================
  // AMAZON CONNECTION HANDLERS
  // ========================

  const handleConnectAmazon = () => {
    setShowConnectAmazonModal(true)
  }

  const handleConnectAmazonSubmit = (data: ConnectAmazonFormData) => {
    // 1. Create new connection (in real app, this would come from OAuth callback)
    const newConnection: AmazonConnection = {
      id: `conn-${Date.now()}`,
      connectionName: data.connectionName,
      region: data.region,
      sellerId: `MOCK${Date.now().toString().slice(-6)}`, // Would come from OAuth
      sellerName: 'Mock Seller Account', // Would come from OAuth
      enabledMarketplaces: [], // User selects after OAuth via Edit Marketplaces
      status: 'connected',
      lastSyncAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    }

    // 2. Add connection to state
    setAmazonConnections([...amazonConnections, newConnection])

    // 3. Link connection to selected brands
    setBrands(
      brands.map((b) =>
        data.brandIds.includes(b.id)
          ? {
              ...b,
              amazonConnectionIds: [...(b.amazonConnectionIds || []), newConnection.id],
              updatedAt: new Date().toISOString(),
            }
          : b
      )
    )

    // 4. Close modal
    setShowConnectAmazonModal(false)
  }

  const handleRefreshConnection = (id: string) => {
    // Simulate refreshing the connection
    setAmazonConnections(
      amazonConnections.map((c) =>
        c.id === id
          ? { ...c, lastSyncAt: new Date().toISOString(), status: 'connected' as const }
          : c
      )
    )
  }

  const handleEditMarketplaces = (id: string) => {
    // In real app, this would open a marketplace selector modal
    alert(`Edit marketplaces for connection ${id}`)
  }

  const handleDisconnectAmazon = (id: string) => {
    if (confirm('Are you sure you want to disconnect this Amazon account?')) {
      setAmazonConnections(amazonConnections.filter((c) => c.id !== id))
    }
  }

  // ========================
  // BRAND HANDLERS
  // ========================

  const handleCreateBrand = () => {
    // In real app, this would open a brand creation form
    const name = prompt('Enter brand name:')
    if (name) {
      const newBrand: Brand = {
        id: `brand-${Date.now()}`,
        name,
        description: '',
        logoUrl: null,
        status: 'active',
        productCount: 0,
        createdAt: new Date().toISOString(),
      }
      setBrands([...brands, newBrand])
    }
  }

  const handleEditBrand = (id: string) => {
    const brand = brands.find((b) => b.id === id)
    if (brand) {
      const name = prompt('Edit brand name:', brand.name)
      if (name) {
        setBrands(
          brands.map((b) =>
            b.id === id ? { ...b, name, updatedAt: new Date().toISOString() } : b
          )
        )
      }
    }
  }

  const handleArchiveBrand = (id: string) => {
    const brand = brands.find((b) => b.id === id)
    if (!brand) return

    const newStatus = brand.status === 'active' ? 'inactive' : 'active'
    const action = newStatus === 'inactive' ? 'archive' : 'restore'

    if (confirm(`Are you sure you want to ${action} this brand?`)) {
      setBrands(
        brands.map((b) =>
          b.id === id ? { ...b, status: newStatus as 'active' | 'inactive' } : b
        )
      )
    }
  }

  // ========================
  // LEG HANDLERS
  // ========================

  const handleCreateLeg = () => {
    setEditingLeg(undefined)
    setShowLegForm(true)
  }

  const handleEditLeg = (id: string) => {
    const leg = legs.find((l) => l.id === id)
    if (leg) {
      setEditingLeg(leg)
      setShowLegForm(true)
    }
  }

  const handleDeleteLeg = (id: string) => {
    // Check if leg is used in any routes
    const routesUsingLeg = routes.filter((r) => r.legIds.includes(id))
    if (routesUsingLeg.length > 0) {
      alert(
        `Cannot delete this leg. It is used in ${routesUsingLeg.length} route(s): ${routesUsingLeg.map((r) => r.name).join(', ')}`
      )
      return
    }
    setLegs(legs.filter((l) => l.id !== id))
  }

  const handleToggleLegActive = (id: string) => {
    setLegs(
      legs.map((l) => (l.id === id ? { ...l, isActive: !l.isActive } : l))
    )
  }

  const handleLegSubmit = (data: LegFormData) => {
    const fromLocation = locations.find((l) => l.id === data.fromLocationId)

    // Handle category-based destination (e.g., "type:amazon-fba")
    const isCategory = data.toLocationId.startsWith('type:')
    let toLocationName: string
    let toLocationType: LocationType | undefined

    if (isCategory) {
      const locType = data.toLocationId.replace('type:', '') as LocationType
      toLocationType = locType
      // Set display name based on category
      if (locType === 'amazon-fba') {
        toLocationName = 'Amazon FBA'
      } else if (locType === 'amazon-awd') {
        toLocationName = 'Amazon AWD'
      } else {
        toLocationName = locType
      }
    } else {
      const toLocation = locations.find((l) => l.id === data.toLocationId)
      toLocationName = toLocation?.name || ''
      toLocationType = undefined
    }

    if (editingLeg) {
      // Update existing leg
      setLegs(
        legs.map((l) =>
          l.id === editingLeg.id
            ? {
                ...l,
                name: data.name,
                fromLocationId: data.fromLocationId,
                fromLocationName: fromLocation?.name || '',
                toLocationId: data.toLocationId,
                toLocationName,
                toLocationType,
                method: data.method,
                transitDays: {
                  min: data.transitDaysMin,
                  typical: data.transitDaysTypical,
                  max: data.transitDaysMax,
                },
                costs: {
                  perUnit: data.costPerUnit,
                  perKg: data.costPerKg,
                  flatFee: data.costFlatFee,
                  currency: 'USD',
                },
                notes: data.notes,
                updatedAt: new Date().toISOString(),
              }
            : l
        )
      )
    } else {
      // Create new leg
      const newLeg: RouteLeg = {
        id: `leg-${Date.now()}`,
        name: data.name,
        fromLocationId: data.fromLocationId,
        fromLocationName: fromLocation?.name || '',
        toLocationId: data.toLocationId,
        toLocationName,
        toLocationType,
        method: data.method,
        transitDays: {
          min: data.transitDaysMin,
          typical: data.transitDaysTypical,
          max: data.transitDaysMax,
        },
        costs: {
          perUnit: data.costPerUnit,
          perKg: data.costPerKg,
          flatFee: data.costFlatFee,
          currency: 'USD',
        },
        isActive: true,
        notes: data.notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setLegs([...legs, newLeg])
    }

    setShowLegForm(false)
    setEditingLeg(undefined)
  }

  // ========================
  // ROUTE HANDLERS
  // ========================

  const handleCreateRoute = () => {
    setEditingRoute(undefined)
    setShowRouteComposer(true)
  }

  const handleEditRoute = (id: string) => {
    const route = routes.find((r) => r.id === id)
    if (route) {
      setEditingRoute(route)
      setShowRouteComposer(true)
    }
  }

  const handleDeleteRoute = (id: string) => {
    setRoutes(routes.filter((r) => r.id !== id))
  }

  const handleSetRouteDefault = (id: string) => {
    const route = routes.find((r) => r.id === id)
    if (!route || route.legIds.length === 0) return

    // Get the origin and destination of this route
    const firstLeg = legs.find((l) => l.id === route.legIds[0])
    const lastLeg = legs.find((l) => l.id === route.legIds[route.legIds.length - 1])
    if (!firstLeg || !lastLeg) return

    const originId = firstLeg.fromLocationId
    const destinationId = lastLeg.toLocationId

    // Unset other defaults for same origin-destination pair
    setRoutes(
      routes.map((r) => {
        if (r.id === id) {
          return { ...r, isDefault: true }
        }
        // Check if this route has the same origin-destination
        if (r.legIds.length > 0) {
          const rFirstLeg = legs.find((l) => l.id === r.legIds[0])
          const rLastLeg = legs.find((l) => l.id === r.legIds[r.legIds.length - 1])
          if (
            rFirstLeg?.fromLocationId === originId &&
            rLastLeg?.toLocationId === destinationId
          ) {
            return { ...r, isDefault: false }
          }
        }
        return r
      })
    )
  }

  const handleToggleRouteActive = (id: string) => {
    setRoutes(
      routes.map((r) => (r.id === id ? { ...r, isActive: !r.isActive } : r))
    )
  }

  const handleRouteSubmit = (data: RouteFormData) => {
    if (editingRoute) {
      // Update existing route
      setRoutes(
        routes.map((r) =>
          r.id === editingRoute.id
            ? {
                ...r,
                name: data.name,
                legIds: data.legIds,
                isDefault: data.isDefault,
                notes: data.notes,
                updatedAt: new Date().toISOString(),
              }
            : r
        )
      )
    } else {
      // Create new route
      const newRoute: ShippingRoute = {
        id: `route-${Date.now()}`,
        name: data.name,
        legIds: data.legIds,
        isDefault: data.isDefault,
        isActive: true,
        notes: data.notes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      setRoutes([...routes, newRoute])
    }

    setShowRouteComposer(false)
    setEditingRoute(undefined)
  }

  return (
    <>
      <SettingsView
        activeTab={activeTab}
        onTabChange={setActiveTab}
        // Amazon Accounts props
        amazonConnections={amazonConnections}
        onConnectAmazon={handleConnectAmazon}
        onRefreshConnection={handleRefreshConnection}
        onEditMarketplaces={handleEditMarketplaces}
        onDisconnectAmazon={handleDisconnectAmazon}
        // Brands props
        brands={brands}
        onCreateBrand={handleCreateBrand}
        onEditBrand={handleEditBrand}
        onArchiveBrand={handleArchiveBrand}
        // Legs props
        legs={legs}
        locations={locations}
        shippingMethods={shippingMethods}
        onCreateLeg={handleCreateLeg}
        onEditLeg={handleEditLeg}
        onDeleteLeg={handleDeleteLeg}
        onToggleLegActive={handleToggleLegActive}
        // Routes props
        routes={routes}
        onCreateRoute={handleCreateRoute}
        onEditRoute={handleEditRoute}
        onDeleteRoute={handleDeleteRoute}
        onSetRouteDefault={handleSetRouteDefault}
        onToggleRouteActive={handleToggleRouteActive}
      />

      {/* Leg Form Modal */}
      {showLegForm && (
        <LegForm
          leg={editingLeg}
          locations={locations}
          shippingMethods={shippingMethods}
          existingLegs={legs}
          onSubmit={handleLegSubmit}
          onCancel={() => {
            setShowLegForm(false)
            setEditingLeg(undefined)
          }}
        />
      )}

      {/* Route Composer Modal */}
      {showRouteComposer && (
        <RouteComposer
          route={editingRoute}
          legs={legs}
          existingRoutes={routes}
          onSubmit={handleRouteSubmit}
          onCancel={() => {
            setShowRouteComposer(false)
            setEditingRoute(undefined)
          }}
        />
      )}

      {/* Connect Amazon Modal */}
      {showConnectAmazonModal && (
        <ConnectAmazonModal
          brands={brands}
          existingConnections={amazonConnections}
          onSubmit={handleConnectAmazonSubmit}
          onCancel={() => setShowConnectAmazonModal(false)}
        />
      )}
    </>
  )
}
