# Replenishment Flow

The AI-assisted journey from demand forecasting to automated stock actions.

```
Forecasts → Intelligence Analysis → Suggestions → Accept Action → Create PO/Transfer
```

---

## Overview

This flow covers the intelligent replenishment lifecycle:
1. Configure safety stock rules
2. Set up demand forecasts with adjustments
3. Review AI-generated suggestions
4. Accept, modify, or dismiss suggestions
5. Auto-create purchase orders or transfers

---

## Flow Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Forecasts  │────▶│   Safety    │────▶│   Routes    │
│ Set Demand  │     │   Stock     │     │  Configure  │
└──────┬──────┘     └──────┬──────┘     └──────┬──────┘
       │                   │                    │
       └───────────────────┼────────────────────┘
                           ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Accept    │◀────│ Suggestions │◀────│    AI       │
│   Action    │     │   Review    │     │  Analysis   │
└──────┬──────┘     └─────────────┘     └─────────────┘
       │
       ▼
┌─────────────┐
│  Create PO  │
│ or Transfer │
└─────────────┘
```

---

## Journey Sequence

### Step 1: Configure Safety Stock
**Section**: Inventory Intelligence → Safety Stock
**Journey**: `intelligence-safety-stock`

1. Navigate to Inventory Intelligence
2. Go to Safety Stock tab
3. Click "Add Rule"
4. Select product
5. Set minimum stock threshold
6. Set reorder quantity
7. Select applicable locations
8. Submit
9. **Result**: Safety stock rule active for product

---

### Step 2: Set Up Forecasts
**Section**: Inventory Intelligence → Forecasts
**Journey**: `intelligence-forecast-create`

1. Navigate to Forecasts tab
2. Click "Add Forecast"
3. Select product
4. Choose forecasting model:
   - Simple Moving Average
   - Exponential Smoothing
   - Seasonal Naive
   - Holt-Winters
5. Set forecast horizon (30/60/90 days)
6. Submit
7. **Result**: Forecast model configured

---

### Step 3: Add Forecast Adjustments
**Section**: Inventory Intelligence → Forecasts
**Journey**: `intelligence-forecast-adjust`

1. Open forecast detail
2. Click "Add Adjustment"
3. Select adjustment type:
   - Percentage (e.g., +20% for promo)
   - Absolute (e.g., +500 units)
   - Seasonal multiplier
   - Cap/floor
4. Set date range
5. Add reason/notes
6. Submit
7. **Result**: Adjustment stacked on base forecast

---

### Step 4: Exclude Anomaly Dates
**Section**: Inventory Intelligence → Forecasts
**Journey**: `intelligence-forecast-blackout`

1. Open forecast detail
2. View anomaly detection flags (auto-detected)
3. Click on flagged date
4. Choose to exclude from forecast calculation
5. Add reason (stockout, holiday, etc.)
6. **Result**: Anomaly excluded, forecast recalculated

---

### Step 5: Configure Routes
**Section**: Inventory Intelligence → Routes (or Settings)
**Journey**: `intelligence-routes`

1. Navigate to Routes tab
2. Click "Add Route"
3. Select origin location
4. Select destination location
5. Add legs (shipping segments)
6. Set transit times per leg
7. Mark as default for this origin-destination pair
8. Submit
9. **Result**: Route available for transfer suggestions

---

### Step 6: Review Dashboard
**Section**: Inventory Intelligence → Dashboard
**Journey**: `intelligence-dashboard`

1. Navigate to Inventory Intelligence
2. View Dashboard tab (default)
3. See summary metrics:
   - Products needing attention
   - Critical stockout risks
   - Pending suggestions
4. Click urgent item to jump to detail
5. **Result**: Overview of replenishment needs

---

### Step 7: Review Transfer Suggestions
**Section**: Inventory Intelligence → Suggestions
**Journey**: `intelligence-suggestions-transfer`

1. Go to Suggestions tab
2. Filter to "Transfer Suggestions"
3. Review suggestion list:
   - Product name
   - Urgency badge (Critical/High/Medium/Low)
   - Days until stockout
   - Suggested quantity
4. Expand row to see:
   - Reasoning breakdown
   - Timeline visualization
   - Route details
5. **Result**: Transfer needs identified

---

### Step 8: Review PO Suggestions
**Section**: Inventory Intelligence → Suggestions
**Journey**: `intelligence-suggestions-po`

1. Filter to "PO Suggestions"
2. Review suggestion list:
   - Supplier name
   - Products to reorder
   - Lead time
   - Suggested quantities
3. Expand row to see:
   - PO timeline with stockout gap
   - Current stock across locations
   - Forecast demand
4. **Result**: Purchase needs identified

---

### Step 9: Accept Suggestion
**Section**: Inventory Intelligence → Suggestions
**Journey**: `intelligence-accept`

1. On suggestion row, click "Accept"
2. Optionally adjust quantity
3. Confirm action
4. **Result**:
   - Transfer suggestion → Creates draft transfer
   - PO suggestion → Creates draft PO
5. Navigate to created entity to complete

---

### Step 10: Dismiss or Snooze
**Section**: Inventory Intelligence → Suggestions
**Journey**: `intelligence-dismiss`

1. On suggestion row:
   - Click "Dismiss" to remove permanently
   - Click "Snooze" to hide temporarily
2. For snooze, select duration (1/3/7 days)
3. **Result**: Suggestion removed from active list

---

## Completion Criteria

The replenishment flow is complete when:
- [ ] Safety stock rules configured
- [ ] Forecast models set up per product
- [ ] Routes configured for transfer paths
- [ ] Suggestions reviewed regularly
- [ ] Actions taken on critical items
- [ ] POs/Transfers created from accepted suggestions

---

## Cross-Section Data

| Created In | Used In |
|------------|---------|
| Forecasts | Suggestions (demand input) |
| Safety Stock | Suggestions (threshold triggers) |
| Routes | Suggestions (transfer timing) |
| Suggestions | Purchase Orders, Transfers |
| Products | All Intelligence features |

---

## Intelligence Logic Overview

### Suggestion Priority
1. **Critical**: Stockout predicted within lead time
2. **High**: Stockout predicted within 2x lead time
3. **Medium**: Below safety stock
4. **Low**: Approaching safety stock

### Forecast Models
- **SMA**: Simple average of N recent periods
- **Exponential**: Weighted average favoring recent data
- **Seasonal Naive**: Same period last year
- **Holt-Winters**: Trend + seasonality decomposition

### Anomaly Detection
- Z-score analysis on historical sales
- Auto-flags unusual spikes or dips
- User can confirm or dismiss flags
