# Theming

HeroUI Vue uses CSS custom properties for theming. This means you can customize every aspect of the design system without touching component code.

## CSS Variables

Override any variable in your CSS:

```css
:root {
  /* Primary accent color (used for buttons, links, focus rings) */
  --accent: oklch(0.65 0.22 270);        /* purple */
  --accent-foreground: oklch(0.98 0 0);  /* white text on accent */

  /* Border radius */
  --radius: 0.25rem;   /* sharp corners */
  /* or */
  --radius: 1rem;      /* very rounded */

  /* Form field radius (defaults to 1.5x --radius) */
  --field-radius: calc(var(--radius) * 1.5);

  /* Background and surface colors */
  --background: oklch(0.97 0 0);
  --surface: oklch(1 0 0);
}
```

## Available Variables

### Colors

| Variable | Default (Light) | Description |
|----------|----------------|-------------|
| `--background` | `oklch(0.97 0 0)` | Page background |
| `--foreground` | dark grey | Text color |
| `--surface` | white | Card/component background |
| `--overlay` | white | Modal/popover background |
| `--accent` | blue | Primary brand color |
| `--success` | green | Success state |
| `--warning` | amber | Warning state |
| `--danger` | red | Error/danger state |
| `--muted` | grey | Muted text |
| `--border` | light grey | Border color |

### Spacing & Shape

| Variable | Default | Description |
|----------|---------|-------------|
| `--radius` | `0.5rem` | Base border radius |
| `--field-radius` | `calc(var(--radius) * 1.5)` | Form field radius |
| `--spacing` | `0.25rem` | Base spacing unit |

## Custom Theme

Create a named theme with a `data-theme` attribute:

```css
[data-theme="ocean"] {
  --accent: oklch(0.65 0.22 230);         /* ocean blue */
  --background: oklch(0.96 0.01 230);
  --surface: oklch(0.99 0.005 230);
  --radius: 0.75rem;
}
```

Apply it to your root element:

```html
<html data-theme="ocean">
```

## Vibrant Palette

Add `data-vibrant-palette="true"` for more saturated soft color variants:

```html
<html data-theme="light" data-vibrant-palette="true">
```

## Per-Component Customization

Override CSS variables on specific components:

```html
<button class="button button--primary" style="--accent: oklch(0.65 0.22 150)">
  Green Button
</button>
```

Or with a CSS class:

```css
.my-button {
  --accent: oklch(0.65 0.22 150);
}
```
