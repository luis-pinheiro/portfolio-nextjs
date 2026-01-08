# Luis Pinheiro Design System

A comprehensive design system for the Luis Pinheiro portfolio website, built for developers, project managers, and clients seeking web development services.

## Brand Personality
**Professional** • **Innovative** • **Efficient** • **Playful** • **Modern** • **Trustworthy**

---

## Quick Start

```css
/* Already imported in globals.css */
@import './design-tokens.css';
@import './typography.css';
@import './components.css';
```

---

## 1. Color System

### Primary Colors (Electric Indigo)
Represents innovation and professionalism.

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary-500` | #6366f1 | Primary buttons, links |
| `--color-primary-600` | #4f46e5 | Hover states |
| `--color-primary-700` | #4338ca | Active states |

### Secondary Colors (Cyan)
Represents trust and technology.

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-secondary-500` | #06b6d4 | Secondary elements |
| `--color-secondary-600` | #0891b2 | Secondary hover |

### Accent Colors (Fuchsia)
Represents creativity and playfulness.

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-accent-500` | #d946ef | Highlights, badges |
| `--color-accent-600` | #c026d3 | Accent hover |

### Semantic Colors

```css
/* Success */
--color-success-500: #22c55e;

/* Warning */
--color-warning-500: #f59e0b;

/* Error */
--color-error-500: #ef4444;

/* Info */
--color-info-500: #3b82f6;
```

### Dark Mode
Automatically handled via CSS custom properties. Add `class="dark"` or `data-theme="dark"` to enable.

---

## 2. Typography

### Font Families

```css
--font-sans: 'Inter', sans-serif;    /* Body text */
--font-display: 'Outfit', sans-serif; /* Headings */
--font-mono: 'JetBrains Mono';        /* Code */
```

### Type Scale (Fluid)

| Class | Size Range | Usage |
|-------|-----------|-------|
| `.h1` / `h1` | 48-64px | Page titles |
| `.h2` / `h2` | 36-48px | Section headings |
| `.h3` / `h3` | 30-40px | Subsections |
| `.h4` / `h4` | 24-32px | Card titles |
| `.h5` / `h5` | 20-24px | Small headings |
| `.h6` / `h6` | 18-20px | Labels |
| `.text-body` | 16-18px | Body text |

### Special Text Classes

```html
<!-- Gradient text -->
<h1 class="text-gradient">Innovative Solutions</h1>

<!-- Lead paragraph -->
<p class="text-lead">Large intro text for important sections.</p>

<!-- Display heading for hero -->
<h1 class="text-display">HERO</h1>

<!-- Overline/label -->
<span class="text-overline">Featured Project</span>
```

---

## 3. Spacing System (8pt Grid)

All spacing follows the 8-point grid for visual consistency.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Micro spacing |
| `--space-2` | 8px | Element gaps |
| `--space-4` | 16px | Component padding |
| `--space-6` | 24px | Card padding |
| `--space-8` | 32px | Section gaps |
| `--space-16` | 64px | Section padding |
| `--space-24` | 96px | Large sections |

### Semantic Spacing

```css
--space-section: 64px;     /* Between sections */
--space-component: 32px;   /* Between components */
--space-element: 16px;     /* Between elements */
```

---

## 4. Components

### Buttons

```html
<!-- Primary (main CTA) -->
<button class="btn btn-md btn-primary">Get Started</button>

<!-- Secondary -->
<button class="btn btn-md btn-secondary">Learn More</button>

<!-- Outline -->
<button class="btn btn-md btn-outline">Contact</button>

<!-- Ghost -->
<button class="btn btn-md btn-ghost">Cancel</button>

<!-- Sizes -->
<button class="btn btn-sm btn-primary">Small</button>
<button class="btn btn-lg btn-primary">Large</button>
```

### Form Elements

```html
<!-- Input -->
<label class="label">Email</label>
<input type="email" class="input" placeholder="you@example.com">
<p class="helper-text">We'll never share your email.</p>

<!-- With error -->
<input type="email" class="input input-error">
<p class="helper-text helper-text-error">Invalid email address</p>

<!-- Textarea -->
<textarea class="input textarea" rows="4"></textarea>

<!-- Checkbox -->
<input type="checkbox" class="checkbox">

<!-- Radio -->
<input type="radio" class="radio">
```

### Cards

```html
<!-- Default card -->
<div class="card">
  <h3 class="h4">Card Title</h3>
  <p>Card content goes here.</p>
</div>

<!-- Elevated (more shadow) -->
<div class="card card-elevated">...</div>

<!-- Outline -->
<div class="card card-outline">...</div>

<!-- Glassmorphism -->
<div class="card card-glass">...</div>

<!-- Featured (gradient border) -->
<div class="card card-featured">...</div>
```

### Badges

```html
<span class="badge badge-primary">New</span>
<span class="badge badge-secondary">Tag</span>
<span class="badge badge-success">Active</span>
<span class="badge badge-warning">Pending</span>
<span class="badge badge-error">Error</span>
```

### Loading States

```html
<!-- Spinner -->
<div class="spinner"></div>

<!-- Skeleton -->
<div class="skeleton" style="width: 100%; height: 20px;"></div>
```

---

## 5. Shadows & Elevation

```css
--shadow-sm   /* Subtle elevation */
--shadow-md   /* Cards, dropdowns */
--shadow-lg   /* Modals, popovers */
--shadow-xl   /* Prominent elements */

/* Glow effects */
--shadow-glow-primary   /* Primary color glow */
--shadow-glow-secondary /* Secondary color glow */
--shadow-glow-accent    /* Accent color glow */
```

---

## 6. Z-Index Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--z-base` | 0 | Default |
| `--z-dropdown` | 10 | Dropdowns |
| `--z-sticky` | 20 | Sticky headers |
| `--z-modal` | 50 | Modals |
| `--z-tooltip` | 70 | Tooltips |
| `--z-toast` | 80 | Notifications |

---

## 7. Accessibility

### Color Contrast
All text meets WCAG AA standards (4.5:1 minimum).

### Focus States
```css
:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}
```

### Touch Targets
Minimum 48x48px for interactive elements.

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  /* Animations disabled automatically */
}
```

---

## 8. Do's and Don'ts

### ✅ Do

- Use spacing tokens (`--space-*`) instead of arbitrary values
- Use semantic color names (`--color-primary-*`) for consistency
- Apply `btn btn-md btn-primary` pattern for buttons
- Test in both light and dark modes
- Ensure focus states are visible

### ❌ Don't

- Don't use hardcoded hex colors (use tokens)
- Don't use arbitrary spacing like `13px` or `27px`
- Don't mix different button styling approaches
- Don't forget dark mode support
- Don't remove focus indicators

---

## 9. Tailwind Integration

The design tokens are also available in Tailwind:

```html
<!-- Using Tailwind with new palette -->
<button class="bg-primary-600 hover:bg-primary-500 text-white px-6 py-3 rounded-lg">
  Button
</button>

<!-- Gradients -->
<div class="bg-gradient-hero">...</div>

<!-- Glow shadows -->
<div class="shadow-glow-primary">...</div>
```

---

## 10. File Structure

```
styles/
├── design-tokens.css   # CSS custom properties
├── typography.css      # Typography system
├── components.css      # Component styles
└── globals.css         # Main styles (imports above)

tailwind.config.js      # Extended with new colors
```

---

## Version

**v1.0.0** - January 2026

---

*Built with ♥ for Luis Pinheiro's portfolio*
