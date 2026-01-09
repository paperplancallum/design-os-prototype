# Inspections Section

## Overview

Manage pre-shipment quality control inspections for batches at the factory. Capture detailed QC data including defect rates, measurements, packaging condition, and photos. Track rework requests and re-inspections when batches fail.

## Components

### InspectionsView
The main section component with summary stats, filters, and inspection table.

**Props:** See `types.ts` for `InspectionsProps`

### InspectionTableRow
Table row component for inspection display with expandable details.

**Features:**
- Batch and product info
- Scheduled/completed date
- Inspector name
- Status badge
- Defect rate percentage
- Pass/Fail result indicator
- Expandable details (defects, measurements, photos)
- Row actions menu

## Inspection Statuses

| Status | Color | Description |
|--------|-------|-------------|
| Scheduled | Blue | Inspection scheduled, not yet started |
| In Progress | Amber | Inspection underway |
| Passed | Green | Inspection passed AQL |
| Failed | Red | Inspection failed AQL |
| Pending Rework | Purple | Awaiting supplier rework |
| Re-inspection | Cyan | Scheduled for re-inspection |

## User Flows

1. **View Inspections** — Browse all inspections with filters
2. **Schedule Inspection** — Create new inspection for a batch
3. **Start Inspection** — Begin recording results
4. **Record Results** — Enter pass/fail, defect rate, findings
5. **Add Defects** — Log specific defects with photos
6. **Take Measurements** — Record dimensional checks
7. **Attach Photos** — Upload defect/product/packaging photos
8. **Create Rework Request** — If failed, request supplier rework
9. **Schedule Re-inspection** — After rework, schedule follow-up
10. **Generate Report** — Export inspection summary

## Summary Stats

- **Total Inspections** — All inspections count
- **Scheduled** — Upcoming inspections
- **Passed** — Successful inspections
- **Failed** — Failed inspections
- **Pending Rework** — Awaiting supplier action
- **Avg Defect Rate** — Average across completed inspections

## Defect Types

| Type | Description |
|------|-------------|
| Cosmetic | Visual defects (scratches, marks) |
| Functional | Product doesn't work correctly |
| Dimensional | Size/measurement issues |
| Packaging | Box/packaging problems |
| Labeling | Label/barcode issues |

## Defect Severity

| Level | Color | Description |
|-------|-------|-------------|
| Minor | Yellow | Acceptable, minor quality issue |
| Major | Orange | Significant issue, may need rework |
| Critical | Red | Severe defect, product unusable |

## Data Requirements

```typescript
inspections: Inspection[]
statusOptions: InspectionStatusOption[]
summary: InspectionSummary
```

## Screenshots

See `inspections-*.png` files in `/product/sections/inspections/`
