# Inspections User Journeys

## Overview
The Inspections section manages pre-shipment quality control, including scheduling, results recording, and inspection agent management.

---

## Journeys

### J1: Schedule Inspection
**Goal**: Arrange QC inspection for a batch
**Preconditions**: PO exists, inspection agents configured
**Steps**:
1. Navigate to Inspections (or from PO detail)
2. Click "Schedule Inspection"
3. In modal:
   - Select PO / batch to inspect
   - Select inspection agent
   - View agent details (rate, specialties)
   - Pick inspection date
   - Add instructions for inspector
4. Click "Schedule"
**Expected Result**: Inspection scheduled with status "scheduled"
**Affects**: PO shows inspection status, agent notified

---

### J2: Record Inspection Results
**Goal**: Document QC findings after inspection
**Preconditions**: Inspection scheduled, inspection complete
**Steps**:
1. Navigate to Inspections
2. Find inspection with status "scheduled"
3. Open detail panel
4. Click "Record Results"
5. Enter findings:
   - Overall result (Pass/Fail/Conditional)
   - Defect rate percentage
   - Sample size inspected
   - Detailed checks (measurements, weight, packaging)
6. Categorize defects found:
   - Cosmetic
   - Functional
   - Dimensional
   - Packaging
   - Labeling
7. Upload photos (optional)
8. Save results
**Expected Result**: Inspection results recorded, status updated
**Affects**: PO inspection status reflects result

---

### J3: Request Rework
**Goal**: Ask supplier to fix defects
**Preconditions**: Inspection completed with issues
**Steps**:
1. Open inspection detail panel
2. Review defects found
3. Click "Request Rework"
4. Select defects to address
5. Add instructions for supplier
6. Submit request
**Expected Result**: Rework request created
**Affects**: Supplier notified, re-inspection may be scheduled

---

### J4: Generate Inspection Report
**Goal**: Create PDF report of inspection
**Preconditions**: Inspection results recorded
**Steps**:
1. Open inspection detail panel
2. Click "Generate Report"
3. Wait for PDF generation
4. Download or share report
**Expected Result**: PDF inspection report created
**Affects**: Documents section shows new report
