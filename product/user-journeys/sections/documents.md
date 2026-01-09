# Documents User Journeys

## Overview
The Documents section serves as a centralized repository for generated PDF documents including purchase orders, inspection reports, and shipping manifests.

---

## Journeys

### J1: Search Documents
**Goal**: Find a specific document
**Preconditions**: Documents have been generated
**Steps**:
1. Navigate to Documents
2. Use search bar to find by:
   - Document name
   - Entity reference (PO number, etc.)
3. Or filter by:
   - Document type (PO, Inspection, Manifest)
   - Date range
4. View matching results
5. Sort by date, name, or type
**Expected Result**: User finds desired document
**Affects**: None (read-only)

---

### J2: Download Document
**Goal**: Get local copy of a document
**Preconditions**: Document exists
**Steps**:
1. Navigate to Documents
2. Find document in list
3. Click row menu → "Download"
4. Or click download icon
5. File downloads to local system
**Expected Result**: PDF file downloaded
**Affects**: None

---

### J3: View Source Entity
**Goal**: Navigate to the entity that generated a document
**Preconditions**: Document exists
**Steps**:
1. Navigate to Documents
2. Find document in list
3. Click row menu → "View Source"
4. System navigates to:
   - PO detail (for PO PDFs)
   - Inspection detail (for reports)
   - Transfer detail (for manifests)
**Expected Result**: User directed to source entity
**Affects**: None
