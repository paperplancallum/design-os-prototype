# Milestone 6: Inspections

## Objective

Implement the Inspections section for quality control tracking.

## Prerequisites

- Milestone 4 (Inventory) — inspections link to batches

## Source Files

From `sections/inspections/`:
- `InspectionsView.tsx` — Main section
- `InspectionTableRow.tsx` — Table row with expandable details
- `types.ts` — TypeScript interfaces
- `data.json` — Sample data
- `tests.md` — Test specifications

## Tasks

### 1. Copy Components

```
src/
  sections/
    inspections/
      InspectionsView.tsx
      InspectionTableRow.tsx
      types.ts
      index.ts
```

### 2. Create Inspections Page

```typescript
import { InspectionsView } from '@/sections/inspections'

export default function InspectionsPage() {
  return (
    <InspectionsView
      inspections={inspections}
      statusOptions={statusOptions}
      summary={calculateSummary(inspections)}
      onViewInspection={handleViewInspection}
      onEditInspection={handleEditInspection}
      onDeleteInspection={handleDeleteInspection}
      onScheduleInspection={handleScheduleInspection}
      onStartInspection={handleStartInspection}
      onCreateRework={handleCreateRework}
      onScheduleReinspection={handleScheduleReinspection}
      onViewBatch={handleViewBatch}
      onGenerateReport={handleGenerateReport}
    />
  )
}
```

### 3. Schedule Inspection Modal

```typescript
interface ScheduleInspectionForm {
  batchId: string        // Select from batches at "factory" stage
  scheduledDate: string  // Date picker
  inspector: string      // Inspector name/ID
  sampleSize: number     // Number of units to inspect
  notes: string          // Special instructions
}

const scheduleInspection = (form: ScheduleInspectionForm) => {
  const batch = batches.find(b => b.id === form.batchId)

  return {
    id: crypto.randomUUID(),
    batchId: form.batchId,
    batchName: `BATCH-${batch.id.slice(0, 3).toUpperCase()}`,
    productName: batch.productName,
    productSku: batch.sku,
    scheduledDate: form.scheduledDate,
    completedDate: null,
    inspector: form.inspector,
    status: 'scheduled',
    sampleSize: form.sampleSize,
    defectsFound: 0,
    defectRate: 0,
    result: 'pending',
    defects: [],
    measurements: [],
    packaging: null,
    photos: [],
    reworkRequest: null,
    notes: form.notes
  }
}
```

### 4. Record Results Modal

Multi-step form for recording inspection results:

**Step 1: Overall Result**
- Sample size actually inspected
- Overall result: Pass / Fail
- Defect count
- Defect rate calculation

**Step 2: Defect Details**
- Defect type selector
- Description
- Quantity affected
- Severity (Minor/Major/Critical)
- Photo upload

**Step 3: Measurements**
- Measurement name
- Spec value
- Actual value
- Pass/Fail per measurement

**Step 4: Packaging Check**
- Box condition: Good / Acceptable / Damaged
- Labeling accuracy: Yes / No
- Barcode scans: Yes / No
- Notes

### 5. AQL (Acceptable Quality Level) Logic

Determine pass/fail based on defect rate:
```typescript
const AQL_THRESHOLDS = {
  minor: 4.0,    // Up to 4% minor defects acceptable
  major: 2.5,    // Up to 2.5% major defects acceptable
  critical: 0.0  // No critical defects allowed
}

const determineResult = (inspection: Inspection) => {
  const minorRate = inspection.defects
    .filter(d => d.severity === 'minor')
    .reduce((sum, d) => sum + d.quantity, 0) / inspection.sampleSize * 100

  const majorRate = inspection.defects
    .filter(d => d.severity === 'major')
    .reduce((sum, d) => sum + d.quantity, 0) / inspection.sampleSize * 100

  const hasCritical = inspection.defects.some(d => d.severity === 'critical')

  if (hasCritical || majorRate > AQL_THRESHOLDS.major || minorRate > AQL_THRESHOLDS.minor) {
    return 'fail'
  }
  return 'pass'
}
```

### 6. Rework Request Flow

When inspection fails:
```typescript
const createReworkRequest = (inspectionId: string, instructions: string) => {
  setInspections(inspections.map(insp => {
    if (insp.id !== inspectionId) return insp
    return {
      ...insp,
      status: 'pending-rework',
      reworkRequest: {
        id: crypto.randomUUID(),
        createdDate: new Date().toISOString(),
        instructions,
        supplierResponse: null,
        completedDate: null,
        status: 'pending'
      }
    }
  }))
}
```

### 7. Re-inspection Scheduling

After rework completion:
```typescript
const scheduleReinspection = (originalInspectionId: string, newDate: string) => {
  const original = inspections.find(i => i.id === originalInspectionId)

  // Create new inspection record
  const reinspection = {
    ...scheduleInspection({
      batchId: original.batchId,
      scheduledDate: newDate,
      inspector: 'TBD',
      sampleSize: original.sampleSize,
      notes: 'Re-inspection after rework completion'
    }),
    status: 're-inspection'
  }

  setInspections([...inspections, reinspection])
}
```

### 8. Photo Upload

Handle inspection photos:
```typescript
const addInspectionPhoto = async (
  inspectionId: string,
  file: File,
  type: 'defect' | 'product' | 'packaging',
  caption: string
) => {
  const url = await uploadFile(file)

  const photo: InspectionPhoto = {
    id: crypto.randomUUID(),
    url,
    caption,
    type
  }

  setInspections(inspections.map(insp => {
    if (insp.id !== inspectionId) return insp
    return {
      ...insp,
      photos: [...insp.photos, photo]
    }
  }))
}
```

### 9. Generate Report

Create inspection report PDF:
- Header with batch/product info
- Overall result and defect rate
- Defect summary table
- Measurement results
- Packaging checklist
- Photo gallery
- Rework request (if applicable)

### 10. Database Schema

```sql
CREATE TABLE inspections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id UUID REFERENCES batches(id) NOT NULL,
  scheduled_date DATE NOT NULL,
  completed_date DATE,
  inspector VARCHAR(255),
  status VARCHAR(30) DEFAULT 'scheduled',
  sample_size INTEGER NOT NULL,
  defects_found INTEGER DEFAULT 0,
  defect_rate DECIMAL(5, 2) DEFAULT 0,
  result VARCHAR(20) DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE inspection_defects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id UUID REFERENCES inspections(id) ON DELETE CASCADE,
  type VARCHAR(30) NOT NULL,
  description TEXT,
  quantity INTEGER NOT NULL,
  severity VARCHAR(20) NOT NULL
);

CREATE TABLE inspection_measurements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id UUID REFERENCES inspections(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  spec_value VARCHAR(50) NOT NULL,
  actual_value VARCHAR(50) NOT NULL,
  passed BOOLEAN NOT NULL
);

CREATE TABLE inspection_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id UUID REFERENCES inspections(id) ON DELETE CASCADE,
  defect_id UUID REFERENCES inspection_defects(id),
  url TEXT NOT NULL,
  caption VARCHAR(255),
  type VARCHAR(20) NOT NULL,
  uploaded_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE rework_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inspection_id UUID REFERENCES inspections(id) ON DELETE CASCADE,
  created_date DATE NOT NULL,
  instructions TEXT NOT NULL,
  supplier_response TEXT,
  completed_date DATE,
  status VARCHAR(20) DEFAULT 'pending'
);
```

## Verification

- [ ] Summary stats display correctly
- [ ] Inspection table shows all columns
- [ ] Status badges display correct colors
- [ ] Result indicators show Pass/Fail/Pending
- [ ] Defect rate colors follow thresholds
- [ ] Schedule inspection flow works
- [ ] Record results flow captures all data
- [ ] Defect entry with severity works
- [ ] Measurement checks work
- [ ] Packaging checklist works
- [ ] Photo upload and gallery work
- [ ] AQL logic determines result correctly
- [ ] Rework request flow works
- [ ] Re-inspection scheduling works
- [ ] Report generation works
- [ ] Batch link navigation works

## Congratulations!

You've completed all milestones. The InventoryOps application now includes:

1. **Foundation** — Shell, navigation, design system
2. **Catalog** — Products and suppliers management
3. **Purchase Orders** — PO creation and tracking
4. **Inventory** — Batch pipeline tracking
5. **Costs & Payments** — Expense and payment tracking
6. **Inspections** — Quality control management
