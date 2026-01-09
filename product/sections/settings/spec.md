# Settings Section Specification

## Purpose

Application-wide configuration and settings management. Provides a central location for users to configure Amazon account connections, manage brands, set up shipping routes, and configure system preferences.

## Features

### Amazon Accounts
Connect and manage Amazon Seller Central accounts via OAuth:
- **Connect Account** - Initiate OAuth flow with Amazon Selling Partner API
- **Manage Marketplaces** - Enable/disable marketplaces for each connected account (US, CA, UK, DE, etc.)
- **Connection Status** - View status (connected, disconnected, expired, pending) and last sync time
- **Region Support** - NA (North America), EU (Europe), FE (Far East) accounts
- **Refresh/Disconnect** - Manually refresh token or disconnect an account

One Amazon account can serve multiple internal brands. Credentials are stored securely and used for inventory sync and product data.

### Brands
Organize products into brands or product lines:
- **Create Brand** - Add a new brand with name, description, and optional logo
- **Edit Brand** - Update brand details
- **Archive Brand** - Soft-delete brands no longer in use
- **Product Count** - See how many products belong to each brand

Brands are organizational groupings; they don't map 1:1 with Amazon accounts. Products require a brand assignment.

### Shipping Routes
Configure shipping paths between locations using a leg-based composition system.

#### Legs
Individual shipping segments between two points:
- **Create Leg** - Define origin, destination, carrier, method, transit times
- **Transit Times** - Min/typical/max days for the segment
- **Costs** - Per unit, per kg, or flat fee
- **Leg Form** - Modal for creating/editing legs

#### Routes (Composed from Legs)
Complete shipping paths built by chaining legs together:
- **Route Composer** - Visual interface to build routes from legs
- **Add legs in sequence** - Factory → Port → Warehouse → Amazon
- **Auto-calculate totals** - Transit time and cost rollup from legs
- **Mark default routes** - Set default route for each origin-destination pair
- **Enable/disable routes** - Toggle without deleting

### Future Settings (placeholders)
- Notifications preferences
- Alert thresholds
- User preferences

## Navigation

Tab-based navigation within the settings section:
- **Amazon Accounts** - Connect and manage Seller Central accounts
- **Brands** - Create and manage product brands
- **Routes** - Shipping route configuration
- **Notifications** (placeholder)
- **Preferences** (placeholder)

## Data Dependencies

- **Locations** - From Locations section (factories, warehouses, Amazon FCs)
- **Shipping Methods** - Static list (sea, air, ground, express, rail)
- **Amazon SP-API** - OAuth credentials and marketplace data

## Integration Points

- **Catalog** - Products belong to Brands; products sync via AmazonConnections
- **Inventory Intelligence** - Uses routes to calculate transit times for suggestions
- **Purchase Orders** - Routes determine supplier → warehouse lead times
- **Transfers** - Routes determine warehouse → Amazon transit times
- **Inventory Sync** - AmazonConnections enable syncing stock levels with Seller Central
