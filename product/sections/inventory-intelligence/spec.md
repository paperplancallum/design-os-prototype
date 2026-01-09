# Inventory Intelligence Specification

## Overview

Intelligent inventory planning and replenishment system that analyzes current stock positions, sales forecasts, and supply chain lead times to generate actionable suggestions for transfers and purchase orders. Helps prevent stockouts by providing early warning alerts and one-click actions to pre-fill transfer and PO forms.

The system considers:
- Current inventory levels at Amazon (FBA/AWD)
- Sales forecasts and seasonal patterns (from separate Forecasts module)
- Safety stock thresholds (defined at catalog/product level)
- Available warehouse inventory for transfers
- In-production goods from pending purchase orders
- Shipping routes with transit times (configured in Settings)

## Architecture Notes

This section focuses purely on **suggestions and actions**. Configuration data is managed elsewhere:
- **Shipping Routes** → Settings section
- **Sales Forecasts** → Separate Forecasts module
- **Safety Stock Rules** → Catalog section (product-level attribute)

## User Flows

### Dashboard Overview
1. User navigates to Inventory Intelligence section
2. Dashboard displays summary metrics:
   - Total active products being monitored
   - Urgency distribution (critical, warning, planned, healthy counts)
   - Location health breakdown (stock status per Amazon location)
3. User sees top 5 most urgent suggestions with quick-action buttons
4. User can click "View All" to see full suggestion lists
5. Dashboard auto-refreshes on configurable interval

### Transfer Suggestions
1. User clicks "Transfer Suggestions" tab
2. System displays list of recommended transfers from warehouses to Amazon locations
3. Each suggestion shows:
   - Product (SKU, name, image)
   - Urgency badge (critical/warning/planned)
   - Current stock at destination
   - Days of stock remaining with stockout date
   - Recommended quantity to transfer
   - Source location with available quantity
   - Suggested route and estimated arrival
4. User can expand row to see full reasoning breakdown
5. User clicks "Accept" to pre-fill a Transfer form
6. User can dismiss or snooze suggestions with optional reason/duration

### Purchase Order Suggestions
1. User clicks "PO Suggestions" tab
2. System displays list of recommended new purchase orders
3. Each suggestion shows:
   - Product (SKU, name)
   - Urgency badge
   - Current stock and gap after any pending transfers
   - Recommended quantity to order
   - Supplier name and lead time
   - Estimated arrival date
4. User expands to see reasoning (why transfer isn't sufficient)
5. User clicks "Accept" to pre-fill a PO form
6. User can dismiss or snooze suggestions

### Suggestion Detail (Modal)
1. User clicks "View Details" or row expansion
2. Modal displays full breakdown:
   - Product info with current stock timeline chart
   - Complete reasoning list with calculations
   - Alternative actions (different route, partial quantity)
   - Accept/Dismiss/Snooze buttons
3. User can adjust recommended quantity before accepting

## UI Requirements

### Dashboard View
- 4 summary stat cards at top:
  - Total SKUs monitored
  - Critical alerts (red background)
  - Pending suggestions
  - Healthy products (green)
- Urgency distribution as horizontal bar chart or donut
- Location health cards showing per-Amazon-location status
- "Top Urgent" card with 5 most critical suggestions
- Last calculated timestamp with refresh button

### Suggestions List View
- Sticky header with filters:
  - Urgency filter (multi-select: critical, warning, planned)
  - Location filter (destination)
  - Search by SKU/product name
- Table with sortable columns:
  - Urgency (badge)
  - Product (SKU + name, truncated)
  - Current Stock
  - Days Remaining (with progress bar)
  - Daily Rate
  - Recommended Qty
  - Source/Supplier
  - Est. Arrival
  - Actions (Accept, Menu with dismiss/snooze)
- Expandable rows showing reasoning
- Bulk actions: accept multiple, dismiss multiple

### Suggestion Detail Modal
- Full-width modal or slide-over
- Stock position section with mini-chart (optional)
- Reasoning section with icon-coded items (info, warning, calculation)
- Action buttons: Accept (primary), Dismiss (secondary), Snooze (tertiary)
- Quantity adjustment input before accepting

## Data Model

### ReplenishmentSuggestion
Generated recommendations (computed, not persisted).
- `id`: Unique identifier
- `type`: transfer | purchase-order
- `urgency`: critical | warning | planned | monitor
- `status`: pending | accepted | dismissed | snoozed
- `productId`, `sku`, `productName`: Product info
- `destinationLocationId`, `destinationLocationName`: Target location
- `currentStock`: Current units at destination
- `inTransitQuantity`: Units already in transit
- `dailySalesRate`, `weeklySalesRate`: Current rates
- `daysOfStockRemaining`: Calculated days until stockout
- `stockoutDate`: Projected stockout date
- `safetyStockThreshold`: Applicable threshold
- `recommendedQty`: Suggested quantity
- `estimatedArrival`: When replenishment would arrive
- For transfers: `sourceLocationId`, `sourceAvailableQty`, `routeId`
- For POs: `supplierId`, `supplierLeadTimeDays`
- `reasoning`: Array of { type, message, value }
- `snoozedUntil`, `dismissedReason`: User actions

### DashboardSummary
Aggregated metrics for the dashboard view.
- `totalProducts`: Total products being monitored
- `urgencyCounts`: { critical, warning, planned, monitor }
- `locationHealth`: Array of { locationId, locationName, healthStatus, suggestionCount }
- `lastCalculatedAt`: Timestamp of last refresh

## Configuration

```yaml
shell: true
tabs:
  - dashboard
  - transfer-suggestions
  - po-suggestions
```

## Algorithm

### Urgency Classification
- **Critical**: Days of stock remaining < minimum lead time to replenish (stockout inevitable)
- **Warning**: Days of stock remaining < safety stock threshold
- **Planned**: Days of stock remaining < 2× safety stock threshold
- **Monitor**: Stock levels healthy, no action needed

### Replenishment Calculation
```
For each product at each Amazon location:
  1. Get current stock + in-transit quantities
  2. Get daily sales rate (apply current seasonal multiplier)
  3. Calculate days of stock = (current + in-transit) / daily rate
  4. Get safety stock threshold (apply seasonal multiplier)
  5. Determine urgency based on thresholds

  If urgency != monitor:
    6. Check warehouse inventory
       - For each warehouse with stock:
         - Get default route to destination
         - Calculate arrival = today + transit days
         - If source has qty: suggest transfer

    7. Check pending production (from open POs)
       - Factor completion dates into coverage calculations

    8. If gap remains after transfers:
       - Get supplier and lead time
       - Suggest purchase order for remaining gap
```

### Target Quantity Calculation
```
Target Stock = (Daily Rate × Target Days of Cover) + Safety Stock
Recommended Qty = Target Stock - Current Stock - In-Transit - Warehouse Transferable
Round up to: case pack size or minimum order quantity
```

## Integration Points

### With Transfers Section
- "Accept Transfer" calls navigation handler with prefill data:
  - Source location ID
  - Destination location ID
  - Line items with SKU, batch selection (FIFO), quantity
  - Suggested route for shipping method

### With Purchase Orders Section
- "Accept PO" calls navigation handler with prefill data:
  - Supplier ID
  - Line items with SKU and quantity

### With Inventory Section
- Reads Stock entity for current positions
- Reads in-transit TransferLineItems

### With Settings Section
- Reads ShippingRoute entities for transit times and defaults

### With Forecasts Module
- Reads SalesForecast entities for daily rates and seasonal multipliers

### With Catalog Section
- References Product for SKU, name, supplier association
- Reads SafetyStock threshold configured at product level

### With Suppliers Section
- References Supplier for lead time in PO suggestions

---

## Sales Forecasting Workbench

### Overview

The Forecasting Workbench transforms the "Forecasts" tab into a comprehensive sales forecasting system. Users can visualize sales history, compare multiple forecasting models, manage data anomalies (blackout days), and apply manual adjustments to fine-tune predictions.

Key capabilities:
- **Sales History Visualization**: Interactive chart showing historical sales with anomaly highlighting
- **Model Comparison**: Run and compare 4 forecasting models simultaneously
- **Anomaly Detection**: Automatic detection of dips (auto-excluded) and spikes (flagged for review)
- **Blackout Day Management**: Toggle inclusion/exclusion of specific days with impact preview
- **Manual Adjustments**: Apply percentage, absolute, or seasonal adjustments
- **Multiple Horizons**: Generate forecasts for 30 days, 90 days, or 6-12 months

### Forecasting Models

#### 1. Simple Moving Average (SMA)
Best for: Stable products with consistent sales
```
SMA(t) = (1/n) × Σ(sales[t-n+1] to sales[t])
```
Parameters:
- `windowDays`: 7, 14, 30, or 90 days

#### 2. Exponential Smoothing
Best for: Products with recent trend changes
```
F(t+1) = α × Y(t) + (1-α) × F(t)
```
Parameters:
- `alpha`: 0.1-0.9 (higher = more weight on recent data)

#### 3. Seasonal Naive
Best for: Products with strong weekly or yearly patterns
```
Forecast = Same day from previous period
```
Parameters:
- `seasonType`: 'weekly' (7 days) or 'yearly' (365 days)

#### 4. Holt-Winters (Triple Exponential Smoothing)
Best for: Products with both trend AND seasonality
```
Level:    L(t) = α(Y(t)/S(t-m)) + (1-α)(L(t-1)+T(t-1))
Trend:    T(t) = β(L(t)-L(t-1)) + (1-β)T(t-1)
Seasonal: S(t) = γ(Y(t)/L(t)) + (1-γ)S(t-m)
Forecast: F(t+h) = (L(t)+h×T(t)) × S(t+h-m)
```
Parameters:
- `alpha`: 0.1-0.5 (level smoothing)
- `beta`: 0.01-0.3 (trend smoothing)
- `gamma`: 0.1-0.5 (seasonal smoothing)
- `seasonLength`: 7 (weekly) or 365 (yearly)

### Anomaly Detection

#### Algorithm: Z-Score with Asymmetric Treatment
```typescript
zScore = (unitsSold - mean) / stdDev

// DIPS: Auto-exclude (likely stockouts/issues)
if (zScore < -2.5) {
  action = 'exclude'
  reason = 'auto-detected-dip'
}

// SPIKES: Flag for review (could be legitimate)
else if (zScore > 2.5) {
  action = 'flag-for-review'
  reason = 'auto-detected-spike'
}

// Stockouts always excluded
if (inventoryWasZero) {
  action = 'exclude'
  reason = 'stockout'
}
```

Rationale for asymmetric treatment:
- **Dips** usually indicate problems (stockouts, listing issues) - exclude automatically
- **Spikes** could be legitimate (viral moment, press coverage) - let user decide

### Accuracy Metrics

#### MAPE (Mean Absolute Percentage Error)
Primary metric for model comparison.
```
MAPE = (100/n) × Σ|Actual - Forecast| / Actual
```

Rating thresholds:
| MAPE | Rating | Visual |
|------|--------|--------|
| < 10% | Excellent | Green |
| 10-20% | Good | Lime |
| 20-30% | Acceptable | Yellow |
| > 30% | Poor | Red |

#### Additional Metrics
- **MAE**: Mean Absolute Error (units)
- **Bias**: Positive = over-forecasting, negative = under-forecasting
- **RMSE**: Root Mean Square Error

### Manual Adjustments

Users can stack multiple adjustments, applied in priority order:

| Type | Description | Example |
|------|-------------|---------|
| `percentage` | Multiply forecast by percentage | +20% for December |
| `absolute-daily` | Add/subtract fixed units per day | +50 units/day for Prime Day |
| `seasonal-override` | Replace specific months | December always 200% |
| `cap` | Maximum daily forecast | Cap at 500 units |
| `floor` | Minimum daily forecast | Floor at 10 units |

### Forecasting Workbench User Flows

#### Generate New Forecast
1. User selects product and location from Forecasts list
2. Clicks "Open in Workbench" or navigates to Builder
3. Selects time horizon (30d, 90d, 6mo, 12mo)
4. System automatically:
   - Loads sales history
   - Runs anomaly detection
   - Calculates all 4 models
   - Displays comparison with accuracy metrics
5. User reviews flagged spike days, toggles as needed
6. User sees forecast impact of each toggle
7. User selects preferred model (or accepts recommendation)
8. User optionally adds manual adjustments
9. Preview shows before/after with adjustment impact
10. User clicks "Apply Forecast" to save

#### Manage Blackout Days
1. User opens blackout management panel
2. Calendar view shows:
   - Red: Excluded days (dips, stockouts)
   - Orange: Flagged for review (spikes)
   - Gray: Normal days
3. User clicks any day to toggle:
   - Exclude → Include (for false positives)
   - Flag → Exclude (confirm it's anomaly)
   - Flag → Include (confirm it's legitimate)
4. Each toggle shows forecast impact preview
5. Changes auto-save

#### Add Manual Adjustment
1. User clicks "Add Adjustment" button
2. Selects adjustment type from dropdown
3. Enters value (%, units, or cap/floor amount)
4. Selects date range (start/end)
5. For seasonal: selects which months
6. Enters reason (required)
7. Preview shows before/after comparison
8. Click "Save Adjustment"
9. Multiple adjustments stack with priority ordering

### Forecasting Workbench UI

#### Main Layout
```
+------------------------------------------------------------------+
| [< Back]  Forecast Builder: {SKU} @ {Location}                   |
+------------------------------------------------------------------+
| Horizon: [30 Days] [90 Days] [6 Months] [12 Months]              |
+------------------------------------------------------------------+
| +-----------------------------------------------------------+    |
| |  SALES HISTORY & FORECAST CHART                            |    |
| |  Legend: [Actual ─] [SMA ···] [Exp ─·] [H-W ══]           |    |
| |                                                            |    |
| |       /\    /\          .....===                          |    |
| |   ───/  \──/  \────....────===                            |    |
| |  ─────────────────────────────────> time                  |    |
| |      ▼ blackout     flagged spike ▲                       |    |
| +-----------------------------------------------------------+    |
|                                                                   |
| +------------------------+  +--------------------------------+   |
| | MODEL COMPARISON       |  | BLACKOUT DAYS (12 excluded)    |   |
| |                        |  |                                 |   |
| | [x] SMA (30d)          |  | [x] Jan 15 - Stockout          |   |
| |     MAPE: 12.3%        |  | [x] Jan 16 - Low inventory     |   |
| |                        |  | [!] Jan 28 - Spike (review)    |   |
| | [x] Exp Smooth         |  |                                 |   |
| |     MAPE: 14.1%        |  | Impact: 45 → 48 units/day      |   |
| |                        |  +--------------------------------+   |
| | [x] Holt-Winters ★     |                                       |
| |     MAPE: 9.8% BEST    |  +--------------------------------+   |
| +------------------------+  | ADJUSTMENTS (2 active)         |   |
|                             | [+ Add Adjustment]             |   |
| ★ RECOMMENDED               |                                 |   |
|                             | Dec: +20% holiday boost        |   |
|                             | Jan 15-21: +50 units/day       |   |
+------------------------------------------------------------------+
| Daily Avg: 48 units | Weekly: 336 | Monthly: 1,440               |
| [Apply Forecast]  [Export CSV]  [Discard Changes]               |
+------------------------------------------------------------------+
```

#### Model Selector Cards
Each model shown as card with:
- Checkbox to include in comparison
- Model name and brief description
- MAPE score with color-coded badge
- "BEST" indicator on recommended model
- Expandable parameters for advanced users

#### Blackout Calendar
- Monthly calendar grid view
- Color-coded day cells:
  - Red background: Excluded
  - Orange border: Flagged for review
  - Green dot: Spike (user confirmed legitimate)
- Click to toggle, hover for details
- Filter by reason type

#### Adjustment Impact Preview
Side-by-side or overlay showing:
- Original forecast line
- Adjusted forecast line
- Shaded area showing difference
- Summary: "+X units total (+Y%)"

### Data Model Additions

See `types.ts` for complete type definitions:
- `SalesHistoryEntry` - Immutable sales ledger
- `BlackoutDay` - Excluded/flagged dates
- `ForecastModelConfig` - Model parameters
- `ForecastResult` - Generated predictions with accuracy
- `ForecastAdjustment` - Manual adjustments
- `AnomalyDetectionSettings` - Detection thresholds

### Configuration Update

```yaml
shell: true
tabs:
  - dashboard
  - transfer-suggestions
  - po-suggestions
  - forecasts              # Forecasting Workbench
```

### Integration with Replenishment

The forecasting workbench output feeds into replenishment suggestions:
1. User generates/approves forecast in workbench
2. Forecast stored as `SalesForecast` entity
3. Replenishment algorithm reads `dailyAverage` from forecast
4. Days of stock calculated using forecast rates
5. Suggestions generated with forecast-based quantities

---

## Account-Level Blackouts (Settings Integration)

### Overview
Manage blackout days at the account level that automatically apply to all products. This allows centralized management of company-wide events (holidays, peak seasons, system maintenance) without configuring each product individually.

### Blackout Scopes
Three levels of blackout inheritance:

| Scope | Applies To | Use Case |
|-------|-----------|----------|
| **Account** | All products | Company holidays, marketplace events (Prime Day, Black Friday) |
| **Product Group** | Products in the group | Category-specific events (seasonal products, clearance) |
| **Product** | Single product | Product-specific anomalies |

### Blackout Inheritance Resolution
When generating forecasts, blackouts are resolved in priority order:
1. **Product-level override** - If product has explicit include/exclude for a date, use that
2. **Product Group blackouts** - Apply if product is in a group with blackouts
3. **Account-level blackouts** - Apply to all products without overrides

### User Flows

#### Access Account Blackouts
1. User clicks "Account Settings" or gear icon in Forecasts tab
2. Slide-over panel opens with two tabs: "Blackout Days" and "Product Groups"

#### Create Account-Wide Blackout
1. User clicks "Add Blackout Day" button
2. Selects scope: "Account-wide" (default) or "Product Group"
3. Enters date or date range
4. Selects reason: Marketplace Event, Company Holiday, System Outage, Seasonal Closure, External Event, Manual
5. Selects action: Exclude from forecasts (default), Flag for review, Include as-is
6. Optionally adds notes
7. Clicks "Add Blackout"

#### Manage Product Groups
1. User switches to "Product Groups" tab
2. Clicks "Add Product Group"
3. Enters group name and optional description
4. Selects products to include in group (checkbox list)
5. Clicks "Create Group"
6. Groups can then have blackouts assigned to them

### UI Requirements

#### Account Settings Panel (Slide-over)
- Header with "Account Settings" title and close button
- Tabs: "Blackout Days" | "Product Groups"
- Add button with dashed border pattern

#### Blackout Days Tab
- "Account-wide Blackouts" section with blue dot indicator
- "Product Group Blackouts" section with purple dot indicator
- Each blackout shows: date range, reason, action, edit/delete buttons
- Collapsible groups showing blackout count

#### Product Groups Tab
- "Add Product Group" button
- List of groups with:
  - Group name and colored indicator
  - Product count
  - Blackout count badge
  - Edit/Delete buttons
  - Preview of first 3 product names

### Inherited Blackout Banner
When viewing a product's forecast in the workbench, show a banner if account or group blackouts apply:
- Banner shows count of inherited blackouts
- "View Details" link opens Account Settings panel
- Option to override inherited blackouts at product level

---

## PO Timeline Visualization (Simplified)

### Overview
Simplified timeline component focusing on the key decision metric: "Will I stock out before this order arrives?" Shows a single timeline with the stockout gap as the hero metric, plus top 3 reasoning items.

### Key Metric: Stockout Gap
The primary decision metric displayed prominently in a color-coded banner:
- **Gap Positive (Red)**: "WILL STOCK OUT 53 DAYS BEFORE ARRIVAL" - Order will NOT arrive in time
- **Gap Negative (Green)**: "ARRIVES 5 DAYS BEFORE STOCKOUT" - Order will arrive in time
- **No Stockout (Green)**: "NO STOCKOUT PROJECTED" - Healthy stock levels

Banner shows: Stockout date | Arrival date | Gap in days

### Single Timeline
Replaces the Phase I/II breakdown with a single journey view:
- **Order node** (left): Order date, supplier name
- **Timeline line** (center): Total days + shipping method (e.g., "70 days via Sea")
- **Arrival node** (right): Arrival date, destination location

Sub-detail shows: "(45d production + 25d shipping)"

### Top 3 Reasoning Items
Filtered from 6+ items to show only the most relevant:

Priority order:
1. **Stockout warnings** - Messages about stockout or lead time urgency
2. **Safety stock warnings** - Current stock vs safety threshold
3. **Key calculations** - Lead time, coverage days

Each item displays with type-specific styling:
- Warning (amber background, triangle icon)
- Calculation (slate background, calculator icon)
- Info (indigo background, info icon)

### Simplified Stock Projection
Compact bar showing:
- Current stock → Projected on arrival (with color-coded status)
- Visual bar with projected fill and safety threshold marker
- Legend: 0 | Safety threshold | Max scale

### UI Requirements

#### Desktop Layout
- Horizontal timeline with two nodes and connecting line
- Duration and method displayed above the line
- Production/shipping breakdown below the line

#### Mobile Layout
- Vertical compact layout with left border connection
- Order and arrival as stacked cards
- Duration info inline

#### Color Coding
- **Critical (red)**: Will stock out before arrival
- **Warning (amber)**: Arrives less than 7 days before stockout
- **Healthy (green)**: Arrives well before stockout
