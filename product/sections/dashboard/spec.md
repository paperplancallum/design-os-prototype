# Dashboard

## Overview
The dashboard provides a unified view of business health, urgent actions, and upcoming operations. It answers "Am I okay?" at a glance while surfacing items that need immediate attention.

## Layout

### 1. Pulse Check (Hero)
A prominent status indicator at the top of the dashboard.

**States:**
- **All Clear**: Green checkmark icon with "All clear" text when no critical items exist
- **Needs Attention**: Red alert icon with "X items need attention" when critical or overdue items exist

**Behavior:**
- Clicking scrolls to the Action Needed section (if visible)
- Count includes: critical stock alerts, overdue payments, pending supplier invoice approvals

---

### 2. Key Metrics Strip
Four compact metric cards in a horizontal row.

| Metric | Source | Calculation |
|--------|--------|-------------|
| Open POs | Purchase Orders | Count where status in (draft, sent, confirmed, partially_received) |
| In Transit | Transfers | Count where status = 'in_transit' |
| Arriving | Transfers | Count where estimatedArrival is within next 7 days |
| Owed | Invoices | Sum of balance where status in ('unpaid', 'partial') |

**Behavior:**
- Each card is clickable, navigating to the relevant section
- "Owed" displays in currency format ($X,XXX or $XXK for large values)

---

### 3. Health Cards
Two side-by-side cards showing inventory and cash flow health.

#### Inventory Health Card
- **Progress bar**: Percentage of SKUs at healthy stock levels
- **Alert count**: Number of SKUs with critical or warning stock status
- **Link**: "View Suggestions" navigates to Inventory Intelligence

#### Cash Flow Card
- **Outstanding**: Total unpaid invoice balance
- **Overdue**: Amount past due date (highlighted red if > 0)
- **Link**: "View Invoices" navigates to Invoices & Payments

---

### 4. Action Needed
A prioritized list of items requiring user action.

**Visibility:** Hidden entirely when no action items exist (no empty state shown)

**Priority Order:**
1. Critical stock suggestions (will stock out soon)
2. Overdue payments
3. Pending supplier invoice approvals
4. Inspections scheduled for today/tomorrow

**Item Structure:**
- Icon indicating type (stock, payment, invoice, inspection)
- Description text
- Inline action button (e.g., "Accept PO", "Record payment", "Review")

**Maximum items:** 5 (with "View all" link if more exist)

---

### 5. This Week Timeline
A 5-day horizontal timeline showing upcoming events.

**Days shown:** Today + next 4 days

**Event types:**
- Transfer arrivals (truck icon)
- Scheduled inspections (magnifying glass icon)
- PO expected completions (package icon)

**Display:**
- Day label (e.g., "Thu 9")
- Event summary below (e.g., "T-154 arrives")
- Empty days show "--"

---

### 6. Quick Actions
Four action buttons for common tasks.

| Button | Action |
|--------|--------|
| + New PO | Navigate to Purchase Orders with create modal |
| + Transfer | Navigate to Transfers with create modal |
| Log Inspection | Navigate to Inspections with create modal |
| Record Payment | Navigate to Invoices with payment modal |

**Mobile behavior:** Sticky at bottom of viewport

---

## Responsive Design

### Desktop (>= 1024px)
- Full layout as shown
- Health cards side by side
- Key metrics in single row

### Tablet (768px - 1023px)
- Health cards side by side
- Key metrics in 2x2 grid

### Mobile (< 768px)
- Single column layout
- Health cards stacked
- Key metrics in 2x2 grid
- Quick actions sticky at bottom

---

## Color Coding

| State | Color | Usage |
|-------|-------|-------|
| All Clear | Green (lime-500) | Pulse check success state |
| Needs Attention | Red (red-500) | Pulse check alert state |
| Critical | Red (red-500) | Critical stock, overdue payments |
| Warning | Amber (amber-500) | Warning stock levels |
| Healthy | Green (lime-500) | Healthy metrics |
| Neutral | Slate | Default text and borders |

---

## Navigation

The dashboard uses `onNavigate` callback to handle navigation to other sections:
- Clicking metric cards
- Clicking health card links
- Clicking action item buttons
- Clicking quick action buttons

Navigation targets:
- `inventory-intelligence` - For stock suggestions
- `invoices-and-payments` - For payments and invoices
- `purchase-orders` - For PO actions
- `transfers` - For transfer actions
- `inspections` - For inspection actions
- `supplier-invoices` - For supplier invoice reviews
