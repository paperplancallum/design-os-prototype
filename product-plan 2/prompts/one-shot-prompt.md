# One-Shot Implementation Prompt

Copy and paste this prompt to your coding assistant to implement the full InventoryOps application.

---

## Prompt

I need you to implement a complete web application called **InventoryOps** — an operations management system for Amazon FBA businesses.

### Before You Start

Please ask me the following questions to understand my setup:

1. **Framework**: What React framework should I use? (Vite, Next.js, Remix, etc.)
2. **Backend**: Do you want a backend? (Supabase, Firebase, custom Node.js, or client-only with local storage)
3. **Authentication**: Do you need user authentication? If so, what provider?
4. **Deployment**: Where will this be deployed? (Vercel, Netlify, AWS, etc.)

### Product Overview

InventoryOps tracks inventory from purchase order through to Amazon fulfillment:

**Key Features:**
- **Catalog**: Manage products (SKUs) and suppliers
- **Purchase Orders**: Create and track POs with suppliers
- **Inventory**: Track batches through pipeline stages (ordered → factory → inspected → in transit → warehouse → Amazon)
- **Costs & Payments**: Track expenses and calculate landed cost per unit
- **Inspections**: Quality control tracking with defect rates and rework requests

**Design System:**
- Primary color: `indigo` (buttons, links, accents)
- Secondary color: `amber` (tags, highlights)
- Neutral color: `slate` (backgrounds, text)
- Typography: Inter (headings/body), IBM Plex Mono (code)

### Implementation Materials

I'm providing you with:

1. **`product-overview.md`** — Full product description
2. **`instructions/one-shot-instructions.md`** — Complete implementation guide
3. **`data-model/types.ts`** — All TypeScript interfaces
4. **`shell/`** — Application shell components
5. **`sections/`** — UI components for each section

Each section folder contains:
- Ready-to-use React components
- TypeScript types
- Sample data for development
- Test specifications

### What I Need

Please implement:

1. Project setup with the agreed framework
2. Design system (Tailwind CSS v4, Google Fonts)
3. Application shell with sidebar navigation
4. All 5 sections with full CRUD functionality
5. Dark mode support
6. Mobile-responsive layouts

### Implementation Order

1. Foundation (shell, navigation, routing)
2. Catalog (products & suppliers)
3. Purchase Orders
4. Inventory (batch pipeline)
5. Costs & Payments
6. Inspections

The provided components are presentation-only. You'll need to:
- Connect state management
- Implement data persistence
- Wire up all callback handlers
- Add modals for create/edit flows
- Implement file uploads for attachments

Let's start by answering my questions above, then we'll begin implementation.

---

**Attachments to include:**
- `product-overview.md`
- `instructions/one-shot-instructions.md`
- `data-model/types.ts`
- `shell/` folder contents
- `sections/` folder contents
