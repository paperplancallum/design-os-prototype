# Tailwind Color Configuration

## Color Choices

- **Primary:** `indigo` — Used for buttons, links, key accents, active states
- **Secondary:** `amber` — Used for tags, highlights, warnings, secondary elements
- **Neutral:** `slate` — Used for backgrounds, text, borders, cards

## Usage Examples

### Primary (Indigo)

```html
<!-- Primary button -->
<button class="bg-indigo-600 hover:bg-indigo-700 text-white">
  Save Changes
</button>

<!-- Primary link -->
<a class="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">
  View Details
</a>

<!-- Active nav item -->
<div class="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300">
  Active Item
</div>
```

### Secondary (Amber)

```html
<!-- Warning badge -->
<span class="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
  Pending
</span>

<!-- Highlight -->
<div class="border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/20">
  Important note
</div>
```

### Neutral (Slate)

```html
<!-- Card -->
<div class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
  Card content
</div>

<!-- Body text -->
<p class="text-slate-600 dark:text-slate-400">
  Description text
</p>

<!-- Heading -->
<h1 class="text-slate-900 dark:text-white">
  Page Title
</h1>
```

## Dark Mode

All components use `dark:` variants for dark mode support:

- Light backgrounds (`bg-white`, `bg-slate-50`) → Dark backgrounds (`dark:bg-slate-800`, `dark:bg-slate-900`)
- Dark text (`text-slate-900`) → Light text (`dark:text-white`)
- Light borders (`border-slate-200`) → Dark borders (`dark:border-slate-700`)
