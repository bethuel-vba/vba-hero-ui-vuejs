# Breadcrumbs

A navigation trail showing the user's location within a hierarchy.

## Import

```ts
import { Breadcrumbs } from 'vba-heroui-vue'
```

## Usage

Pass an array of items via the `items` prop:

```vue
<script setup>
const items = [
  { label: 'Home', href: '/' },
  { label: 'Components', href: '/components' },
  { label: 'Breadcrumbs', current: true },
]
</script>

<template>
  <Breadcrumbs :items="items" />
</template>
```

Each item is an object: `label` (text), optional `href` (renders a link), and optional `current` (marks the active page with `aria-current="page"` and renders plain text instead of a link).

## Custom Separator

```vue
<template>
  <Breadcrumbs :items="items" separator="›" />
</template>
```

## Custom Content

When the default slot is used, it replaces the generated list entirely, so you can compose your own markup:

```vue
<template>
  <Breadcrumbs>
    <ol class="contents">
      <li class="breadcrumbs__item">
        <a href="/" class="breadcrumbs__link">Home</a>
      </li>
    </ol>
  </Breadcrumbs>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `BreadcrumbItem[]` | `[]` | Items to render (`{ label, href?, current? }`) |
| `separator` | `string` | `'/'` | Character shown between items |
| `class` | `string` | — | Extra class on the `nav` |

## Customization

The root is a `<nav aria-label="Breadcrumb">` with class `breadcrumbs`. Target the inner classes to restyle:

```css
.breadcrumbs__link { color: var(--accent); }
.breadcrumbs__separator { opacity: 0.5; }
```
