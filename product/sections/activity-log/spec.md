# Activity Log

## Overview

Track and display all changes made by users across the system. Provides a comprehensive audit trail showing who changed what, when, and the before/after values. Essential for compliance, debugging, and understanding system history.

## User Flows

- View chronological list of all activity, newest first
- Filter by entity type (Product, PO, Transfer, Inspection, etc.)
- Filter by action type (Created, Updated, Deleted, Status Changed)
- Filter by user who made the change
- Filter by date range
- Search by entity name or field values
- Group entries by day, entity, or user
- Expand an entry to see full field-by-field change details
- Click entity name to navigate to that entity
- Export activity log to CSV

## UI Requirements

- List view with expandable entries
- Each entry shows: timestamp (relative), user avatar and name, action badge, entity type icon and name
- Expandable detail showing field-level changes with old/new values
- Before/after values rendered appropriately by type (text, number, currency, boolean, status)
- Date group headers when grouping by day
- Filter bar with search input, entity type dropdown, action type dropdown, date range picker
- Summary cards showing: Total Entries, This Week, Most Active User, Most Changed Entity
- Empty state when no activity matches filters
- Results count footer

## Activity Data

- Timestamp with timezone (ISO 8601)
- User: ID, name, email, avatar URL
- Entity: type, ID, display name
- Action: create, update, delete, status_change
- Changes: array of field changes with field name, label, old value, new value, value type
- Metadata: IP address, user agent (for security audits)
- Notes: optional description of the change

## Configuration

- shell: true
