# Pagination

Navigation for splitting content across multiple pages.

## Import

```ts
import { Pagination } from 'vba-heroui-vue'
```

## Usage

`Pagination` emits `update:modelValue`, so the current page is driven with `v-model`:

```vue
<script setup>
import { ref } from 'vue'
const page = ref(1)
</script>

<template>
  <Pagination v-model="page" :total="200" :per-page="10" />
</template>
```

The total number of pages is computed as `ceil(total / perPage)`. Previous/next arrows are rendered automatically and disabled at the bounds.

## Siblings and Boundaries

`siblings` controls how many page buttons appear on each side of the current page, and `boundaries` controls how many are pinned at the start and end. Gaps are shown as an ellipsis.

```vue
<template>
  <Pagination v-model="page" :total="500" :per-page="10" :siblings="2" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `number` | `1` | Current page (use with `v-model`) |
| `total` | `number` | — | Total number of items (required) |
| `perPage` | `number` | `10` | Items per page |
| `siblings` | `number` | `1` | Page buttons shown either side of the current page |
| `boundaries` | `number` | `1` | Page buttons pinned at the start and end |
| `class` | `string` | — | Extra class on the `nav` |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `number` | Fired when a page is selected or an arrow is clicked |

## Customization

The root is a `<nav aria-label="Pagination">` with class `pagination`. Each page button has class `pagination__item`, and the active one carries `data-selected` and `aria-current="page"`:

```css
.pagination__item[data-selected] { background: var(--accent); }
```
