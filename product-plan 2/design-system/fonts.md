# Typography Configuration

## Google Fonts Import

Add to your HTML `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

Or in your CSS:

```css
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap');
```

## Font Usage

| Purpose | Font | Weights |
|---------|------|---------|
| Headings | Inter | 600 (semibold), 700 (bold) |
| Body text | Inter | 400 (regular), 500 (medium) |
| Code/technical | IBM Plex Mono | 400, 500 |

## Tailwind Configuration

If using Tailwind, extend your theme:

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
    },
  },
}
```

## Usage Examples

```html
<!-- Page heading -->
<h1 class="text-2xl font-semibold text-slate-900 dark:text-white">
  Page Title
</h1>

<!-- Body text -->
<p class="text-sm text-slate-600 dark:text-slate-400">
  Description text
</p>

<!-- Code/technical -->
<code class="font-mono text-sm bg-slate-100 dark:bg-slate-800 px-1 rounded">
  SKU-12345
</code>
```
