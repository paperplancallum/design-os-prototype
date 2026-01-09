# Inspections — Test Specifications

## Summary Stats

- [ ] Total inspections count displayed
- [ ] Scheduled count displayed
- [ ] Passed count displayed (green)
- [ ] Failed count displayed (red)
- [ ] Pending rework count displayed
- [ ] Average defect rate displayed (%)
- [ ] Stats update when data changes

## Display & Empty States

- [ ] Shows "No inspections scheduled" when empty
- [ ] Shows "Schedule your first inspection" link
- [ ] Displays inspections in table format
- [ ] Upcoming inspections sorted first

## Table Columns

- [ ] Batch column (batch name + product name)
- [ ] Product SKU column
- [ ] Scheduled Date column
- [ ] Completed Date column (or "—" if pending)
- [ ] Inspector column
- [ ] Status badge column
- [ ] Defect Rate column (%)
- [ ] Result indicator (Pass/Fail/Pending)
- [ ] Actions column

## Status Badges

- [ ] Scheduled shows blue badge
- [ ] In Progress shows amber badge
- [ ] Passed shows green badge
- [ ] Failed shows red badge
- [ ] Pending Rework shows purple badge
- [ ] Re-inspection shows cyan badge

## Result Indicator

- [ ] Pass shows green checkmark icon
- [ ] Fail shows red X icon
- [ ] Pending shows gray clock icon

## Defect Rate Display

- [ ] Shows percentage value
- [ ] Green text if < 2%
- [ ] Amber text if 2-5%
- [ ] Red text if > 5%

## Search & Filtering

- [ ] Search by batch name
- [ ] Search by product name/SKU
- [ ] Search by inspector name
- [ ] Filter by status (dropdown)
- [ ] Filter by result (Pass/Fail/Pending)
- [ ] Date range filter
- [ ] Clear filters button
- [ ] Shows "No inspections match" when no results

## Sorting

- [ ] Sort by scheduled date
- [ ] Sort by completed date
- [ ] Sort by defect rate
- [ ] Sort by status
- [ ] Sort indicator visible

## Expandable Rows

- [ ] Chevron button expands row
- [ ] Expanded shows defect list
- [ ] Expanded shows measurement checks
- [ ] Expanded shows packaging check results
- [ ] Expanded shows photo gallery
- [ ] Expanded shows rework request (if exists)
- [ ] Expanded shows notes

## Defect List Display

- [ ] Shows defect type badge
- [ ] Shows description
- [ ] Shows quantity found
- [ ] Shows severity badge
- [ ] Links to associated photos

## Measurement Checks Display

- [ ] Shows measurement name
- [ ] Shows spec value
- [ ] Shows actual value
- [ ] Shows pass/fail indicator
- [ ] Failed measurements highlighted

## Packaging Check Display

- [ ] Shows box condition status
- [ ] Shows labeling accuracy (yes/no)
- [ ] Shows barcode scans (yes/no)
- [ ] Shows notes if present

## Photo Gallery

- [ ] Thumbnails for all photos
- [ ] Click thumbnail to enlarge
- [ ] Shows caption under each photo
- [ ] Photos grouped by type (defect/product/packaging)

## Rework Request Display

- [ ] Shows created date
- [ ] Shows instructions text
- [ ] Shows supplier response (if any)
- [ ] Shows rework status badge
- [ ] Shows completed date (if completed)

## Actions

- [ ] "Schedule Inspection" button calls `onScheduleInspection`
- [ ] View calls `onViewInspection` with ID
- [ ] Edit calls `onEditInspection` with ID
- [ ] Delete calls `onDeleteInspection` with ID
- [ ] Start Inspection calls `onStartInspection` (for scheduled)
- [ ] Create Rework calls `onCreateRework` (for failed)
- [ ] Schedule Re-inspection calls `onScheduleReinspection`
- [ ] View Batch calls `onViewBatch` with batch ID
- [ ] Generate Report calls `onGenerateReport`

## Schedule Inspection Flow

- [ ] Opens scheduling modal
- [ ] Batch selector dropdown
- [ ] Date picker for scheduled date
- [ ] Inspector name field
- [ ] Sample size field
- [ ] Notes field
- [ ] Save creates inspection

## Record Results Flow

- [ ] Sample size field
- [ ] Overall result selector (Pass/Fail)
- [ ] Defect checklist with types
- [ ] Add defect button for each type
- [ ] Severity selector per defect
- [ ] Quantity field per defect
- [ ] Photo upload per defect
- [ ] Measurement fields
- [ ] Packaging checklist
- [ ] General notes
- [ ] Save updates inspection

## Rework Request Flow

- [ ] Opens rework modal
- [ ] Instructions textarea
- [ ] Save creates rework request
- [ ] Sends to supplier (simulated)

## Responsive Behavior

- [ ] Table scrolls horizontally on mobile
- [ ] Summary stats stack on mobile
- [ ] Photo gallery is touch-friendly
- [ ] Actions remain accessible

## Validation

- [ ] Sample size must be positive
- [ ] Defect quantity cannot exceed sample size
- [ ] At least one measurement for passed inspections
- [ ] Photos required for defects
