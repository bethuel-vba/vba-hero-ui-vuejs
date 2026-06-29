# Surface

A neutral background container for grouping content, with layered grey variants.

## Import

```ts
import { Surface } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Surface>
    <p>Content sitting on a surface.</p>
  </Surface>
</template>
```

## Variants

```vue
<template>
  <Surface variant="default">Default</Surface>
  <Surface variant="secondary">Secondary (slightly grey)</Surface>
  <Surface variant="tertiary">Tertiary (more grey)</Surface>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'secondary' \| 'tertiary'` | `'default'` | Surface background level |
| `class` | `string` | — | Additional classes merged onto the container |

## Customization

The component is powered by the exported `surfaceVariants` helper and renders
with the `surface` base class (`surface--secondary`, `surface--tertiary` for
variants). Import `surfaceVariants` to reuse the same styles elsewhere:

```ts
import { surfaceVariants } from 'vba-heroui-vue'

const cls = surfaceVariants({ variant: 'secondary' })
```
