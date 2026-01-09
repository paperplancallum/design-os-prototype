# Magic Links

## Overview

Magic links enable external stakeholders (suppliers, shipping partners) to interact with your system via secure, tokenized URLs without requiring user accounts. Each link is tied to a specific entity (Purchase Order or Transfer) and purpose (invoice submission or document upload), with full lifecycle tracking.

## Use Cases

### 1. Supplier Invoice Submission
When you send a PO to a supplier, generate a magic link that allows them to:
- View the PO line items (products, quantities)
- Submit actual unit prices (which may differ from quoted prices)
- Add additional costs (handling fees, rush fees, tooling, etc.)
- Submit notes about the order

Upon submission, a pending SupplierInvoice is created for your review and approval.

### 2. Transfer Document Collection
When arranging a shipment through a shipping agent, generate a magic link that allows them to:
- Upload required documents (Bill of Lading, Proof of Delivery, Insurance Certificate)
- Provide tracking updates
- Update actual pickup/delivery dates
- Add notes

Upon submission, documents are attached to the transfer automatically.

## User Flows

### Generate Magic Link
1. From PO detail or Transfer detail, user clicks "Generate Magic Link"
2. Modal opens with pre-filled recipient info (from supplier or shipping agent)
3. User configures:
   - Recipient email (editable)
   - Recipient name
   - Expiration (7, 14, 30 days)
   - Custom message (optional)
   - Send immediately (checkbox)
4. User clicks "Generate"
5. System creates magic link and optionally sends email
6. User sees confirmation with link URL (for manual sharing if needed)

### View Magic Links
1. Navigate to Magic Links page (or view from entity detail)
2. See list of all links with status, recipient, entity, expiration
3. Filter by status (active, submitted, expired, revoked)
4. Filter by entity type (PO or Transfer)
5. Sort by created date, expiration, or status

### Send Reminder
1. From link row or detail, click "Send Reminder"
2. System sends reminder email with the same link
3. Event logged in link timeline

### Revoke Link
1. From link row or detail, click "Revoke"
2. Confirm revocation
3. Link is marked as revoked and can no longer be accessed
4. Event logged in link timeline

### Regenerate Link
1. From expired or revoked link, click "Regenerate"
2. New link created with fresh expiration
3. Original link marked as regenerated
4. User can send new link to recipient

### View Link Timeline
1. Click on a magic link to open detail panel
2. See full event timeline: created, sent, viewed, submitted, etc.
3. See submission data (if submitted)
4. Link to parent entity (PO or Transfer)

## External User Flows

### Supplier Invoice Form
1. Supplier receives email with magic link
2. Clicks link, arrives at invoice submission form
3. Sees read-only PO info: products, quantities
4. Fills in unit price for each line item
5. Optionally adds additional costs
6. Enters their name, email, and any notes
7. Clicks "Submit Invoice"
8. Sees confirmation page

### Transfer Document Form
1. Shipping partner receives email with magic link
2. Clicks link, arrives at document upload form
3. Sees read-only transfer info: route, carrier, products
4. Uploads required documents (drag-and-drop or file picker)
5. Optionally provides tracking updates
6. Enters their name, email, and any notes
7. Clicks "Submit Documents"
8. Sees confirmation page

## UI Requirements

### Magic Links List Page
- Title: "Magic Links"
- Subtitle: "Track external form submissions"
- Filter chips: All, Active, Pending, Submitted, Expired

### Stats Bar
- Active Links count
- Pending Submission count
- Submitted This Week count
- Expiring Soon count (within 24 hours)

### Filters
- Status dropdown (Active, Submitted, Expired, Revoked)
- Entity Type dropdown (Purchase Order, Transfer)
- Search by recipient email or entity name

### Magic Links Table
Columns:
- Entity (linked entity name, clickable)
- Recipient (name + email)
- Purpose (badge: Invoice, Documents)
- Status (badge with color)
- Created (relative date)
- Expires (relative date or "Expired")
- Actions menu (View, Send Reminder, Revoke, Regenerate)

### Magic Link Detail Panel
- Header with entity link and recipient info
- Status badge and expiration
- Event Timeline showing all activity
- Submission Data section (if submitted)
- Actions: Send Reminder, Revoke/Regenerate

### Generate Magic Link Modal
- Recipient Email (input, pre-filled)
- Recipient Name (input, pre-filled)
- Expiration (dropdown: 7, 14, 30 days)
- Custom Message (textarea, optional)
- Send Immediately (checkbox, default checked)
- Cancel / Generate buttons

### External Form Pages (Supplier Invoice)
- Company branding header
- Read-only PO information
- Line items table with editable price column
- Additional costs section (add/remove rows)
- Notes textarea
- Submitter info (name, email)
- Submit button
- Expiration warning if < 24 hours

### External Form Pages (Transfer Documents)
- Company branding header
- Read-only transfer information
- Document upload area (per document type)
- Tracking updates section (optional)
- Notes textarea
- Submitter info (name, email)
- Submit button
- Expiration warning if < 24 hours

## Data Model

### MagicLink
- id: string
- tokenHash: string
- linkedEntityType: 'purchase-order' | 'transfer'
- linkedEntityId: string
- linkedEntityName: string
- purpose: 'invoice-submission' | 'document-upload'
- status: 'active' | 'submitted' | 'expired' | 'revoked'
- createdAt, expiresAt: string
- sentAt, firstViewedAt, submittedAt, revokedAt: string | null
- recipientEmail, recipientName, recipientRole: string
- createdByUserId, createdByUserName: string
- submissionData: object | null
- notes: string

### MagicLinkEvent
- id: string
- magicLinkId: string
- eventType: 'created' | 'sent' | 'viewed' | 'submitted' | etc.
- timestamp: string
- ipAddress, userAgent: string | null
- metadata: object
- triggeredByUserId, triggeredByUserName: string | null

## Security Considerations

- Tokens are random 32-byte values, URL-safe base64 encoded
- Only token hash is stored in database (not raw token)
- Links expire after configured duration
- Rate limiting on token lookup to prevent brute force
- IP logging (anonymized) for audit trail
- One-time submission: link becomes unusable after form submitted
- Links can be revoked at any time

## Configuration
- shell: false (accessed from PO/Transfer detail or dedicated page)
