# Design System — English Speech Analyzer

## Color Philosophy

Two modes sharing the same color DNA. Light mode is the default; dark mode is user-toggled.
Colors are not decorative — each accent color is permanently tied to a specific score category so users learn the visual language without thinking.

---

## Color Palette

### Light Mode (Default)

| Token | Hex | Usage |
|---|---|---|
| `bg-primary` | `#F5F7FA` | Page background |
| `bg-surface` | `#FFFFFF` | Cards, panels |
| `brand-cyan` | `#0099CC` | Grammar score, primary CTA |
| `brand-lime` | `#6DBF00` | Vocabulary score, success states |
| `brand-warm` | `#FF5733` | Fluency score, warnings |
| `text-primary` | `#111827` | Body text, headings |
| `text-secondary` | `#6B7280` | Labels, captions |
| `border` | `#E5E7EB` | Card borders, dividers |

### Dark Mode (User preference)

| Token | Hex | Usage |
|---|---|---|
| `bg-primary` | `#0A0A0A` | Page background |
| `bg-surface` | `#141414` | Cards, panels |
| `bg-surface-raised` | `#1E1E1E` | Elevated cards |
| `brand-cyan` | `#00D4FF` | Grammar score, primary CTA |
| `brand-lime` | `#CCFF00` | Vocabulary score, success states |
| `brand-warm` | `#FF6B35` | Fluency score, warnings |
| `text-primary` | `#F5F5F5` | Body text, headings |
| `text-secondary` | `#666666` | Labels, captions |
| `border` | `#2A2A2A` | Card borders, dividers |

### Score Color Mapping

This mapping must be consistent across every screen — cards, charts, badges, progress bars.

| Category | Light | Dark |
|---|---|---|
| Grammar | `#0099CC` | `#00D4FF` |
| Vocabulary | `#6DBF00` | `#CCFF00` |
| Fluency | `#FF5733` | `#FF6B35` |
| Overall | Gradient: cyan → lime | Gradient: cyan → lime |

---

## Tailwind Config

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: {
            light: '#0099CC',
            dark: '#00D4FF',
          },
          lime: {
            light: '#6DBF00',
            dark: '#CCFF00',
          },
          warm: {
            light: '#FF5733',
            dark: '#FF6B35',
          },
        },
        bg: {
          light: '#F5F7FA',
          dark: '#0A0A0A',
          surface: {
            light: '#FFFFFF',
            dark: '#141414',
          },
        },
      },
    },
  },
}
```

---

## Typography

### Font Family

**Primary: Plus Jakarta Sans**
- Use for all headings, scores, labels, and UI text
- Source: Google Fonts (free)
- Import: `https://fonts.google.com/specimen/Plus+Jakarta+Sans`

```css
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

:root {
  --font-primary: 'Plus Jakarta Sans', sans-serif;
}
```

### Type Scale

| Token | Size | Weight | Usage |
|---|---|---|---|
| `display` | 48px | 700 | Hero score, landing headline |
| `heading-1` | 32px | 700 | Page titles |
| `heading-2` | 24px | 600 | Section titles |
| `heading-3` | 18px | 600 | Card titles |
| `body` | 16px | 400 | Body text |
| `small` | 14px | 400 | Secondary text |
| `caption` | 12px | 500 | Labels, badges |
| `overline` | 10px | 500 | Category labels (uppercase, letter-spacing: 0.08em) |

### Letter Spacing

- Score numbers: `letter-spacing: -0.02em` — tighter, more impactful
- Overline / category labels: `letter-spacing: 0.08em` — wider, readable at small sizes
- Everything else: default

---

## Component Rules

### Score Cards

- Score number: 32px, weight 700, brand color of that category
- Category label: 10px, uppercase, `letter-spacing: 0.08em`, muted
- Background: `bg-surface`
- Border: `0.5px solid border-color`
- Border radius: `10px`
- No shadow

### Progress Bars

- Track: `border-color` (muted)
- Fill: brand color of that category
- Height: `5px`
- Border radius: `3px`
- Overall score bar: gradient from `brand-cyan` to `brand-lime`

### Buttons

- Primary: filled with `brand-cyan`, white text, pill shape (`border-radius: 999px`)
- Secondary: outlined, `0.5px solid border-color`, transparent background
- Font weight: 600
- Padding: `9px 20px`
- No shadows

### Microphone Button

- Large, centered, pill or circle shape
- Active (recording) state: pulse animation using `brand-cyan`
- Animation: only on the recording state — no other animated elements

---

## Animation Rules

Animations are used in exactly 3 places. Nowhere else.

| Element | Animation | Purpose |
|---|---|---|
| Microphone button (recording state) | Pulse ring, `brand-cyan` | Signals active recording |
| Score counter | Count up from 0 to final score | Makes the result feel earned |
| Score progress bar | Width transition, 600ms ease-out | Visualizes the score value |

No hover animations, no page transitions, no decorative motion.

---

## Dark Mode Toggle

- User-controlled, not system-preference by default
- Toggle lives in the top-right navigation
- Preference saved to `localStorage`
- CSS variables switch on `[data-theme="dark"]` applied to `<html>`

```css
:root {
  --color-bg: #F5F7FA;
  --color-surface: #FFFFFF;
  --color-brand-cyan: #0099CC;
  --color-brand-lime: #6DBF00;
  --color-brand-warm: #FF5733;
  --color-text: #111827;
  --color-text-muted: #6B7280;
  --color-border: #E5E7EB;
}

[data-theme="dark"] {
  --color-bg: #0A0A0A;
  --color-surface: #141414;
  --color-brand-cyan: #00D4FF;
  --color-brand-lime: #CCFF00;
  --color-brand-warm: #FF6B35;
  --color-text: #F5F5F5;
  --color-text-muted: #666666;
  --color-border: #2A2A2A;
}
```

---

## Out of Scope (v1)

- Purple in any form — too strongly associated with AI products
- Gradients as backgrounds — only used on progress bars and overall score
- Shadows — flat design throughout
- More than 3 animation instances
- System-level dark mode detection (user toggle only)
