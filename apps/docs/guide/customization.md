# Customization

HeroUI Vue is built to be customized without forking component code. There are four layers you can reach for, from broadest to most surgical:

1. **Design tokens** — change CSS variables to restyle everything at once
2. **Semantic utilities** — use token-backed Tailwind classes in your own markup
3. **BEM class overrides** — target a component's internal classes
4. **Per-instance overrides** — pass `class` / inline `style` to a single component

See [Theming](/guide/theming) for the high-level token model; this page goes deeper.

## 1. Design tokens

Every color, radius, and shadow is a CSS custom property. Override them on `:root` (global) or any scope.

```css
:root {
  --accent: oklch(0.62 0.19 254);
  --radius: 0.5rem;
}
```

### Token reference

| Token | Purpose |
|-------|---------|
| `--background`, `--foreground` | Page background / default text |
| `--surface`, `--surface-secondary`, `--surface-tertiary` | Card & panel backgrounds |
| `--overlay` | Modal / popover background |
| `--accent`, `--accent-foreground`, `--accent-hover`, `--accent-soft`, `--accent-soft-foreground` | Primary brand color + variants |
| `--success`, `--warning`, `--danger` (each with `-foreground`, `-hover`, `-soft`, `-soft-foreground`) | Status colors |
| `--default`, `--default-foreground` | Neutral control color |
| `--muted` | Secondary / muted text |
| `--border`, `--separator` | Lines & dividers |
| `--field-background`, `--field-foreground`, `--field-border`, `--field-placeholder` | Form field surfaces |
| `--focus` | Focus ring color |
| `--radius` | Base corner radius |
| `--field-radius` | Form field radius (defaults to `1.5 × --radius`) |
| `--spacing` | Base spacing unit |
| `--disabled-opacity` | Opacity applied to disabled elements |

The full list lives in the styles package (`themes/default/variables.css`). Light and dark values are both defined there — overriding the base token affects both unless you scope it (see [Dark Mode](/guide/dark-mode)).

## 2. Semantic color utilities

The token system is registered with Tailwind, so you get utility classes backed by the live tokens — they react to theme changes automatically:

```vue
<template>
  <div class="bg-surface text-foreground border border-border rounded-field p-4">
    <span class="text-accent">Accent text</span>
    <span class="text-muted">Muted text</span>
  </div>
</template>
```

Available families (for every token above): `bg-*`, `text-*`, `border-*`, `stroke-*`, `fill-*`, `ring-*`. For example: `bg-accent`, `text-accent-foreground`, `bg-success-soft`, `border-separator`, `text-danger`.

There are also a few helper utilities: `rounded-field`, `shadow-surface`, `shadow-overlay`, `shadow-field`, `status-focused`, `status-disabled`, and `scrollbar`.

## 3. BEM class overrides

Every component renders predictable [BEM](https://getbem.com/) classes (`block`, `block--modifier`, `block__element`). Target them in global CSS to restyle a component everywhere:

```css
/* Make all primary buttons pill-shaped */
.button--primary {
  border-radius: 9999px;
}

/* Tweak card headers */
.card__header {
  border-bottom: 1px solid var(--separator);
}
```

Because `tailwind-variants` powers the class composition, your overrides merge cleanly with the defaults.

## 4. Per-instance overrides

Every component accepts a `class` prop (merged via `tailwind-merge`, so later classes win) and inline `style`:

```vue
<template>
  <!-- one-off class -->
  <Button class="w-full uppercase tracking-wide">Submit</Button>

  <!-- scoped token override: a single green button -->
  <Button :style="{ '--accent': 'oklch(0.65 0.22 150)' }">Green</Button>
</template>
```

Scoping a token on a wrapper cascades to everything inside it:

```vue
<template>
  <section :style="{ '--accent': 'oklch(0.7 0.18 320)' }">
    <!-- every accent-colored control in here is pink -->
    <Button>Save</Button>
    <Checkbox v-model="checked" />
  </section>
</template>
```

## Building your own theme

Combine the layers to ship a named theme that users can opt into with `data-theme`:

```css
[data-theme="brand"] {
  --accent: oklch(0.6 0.2 280);
  --accent-foreground: oklch(0.99 0 0);
  --radius: 0.75rem;
  --surface: oklch(0.99 0.005 280);
}
```

```html
<html data-theme="brand">
```

For more saturated soft variants, add `data-vibrant-palette="true"` alongside the theme.
