# Color Swatch

A preview chip that displays a single color value. Wraps reka-ui's `ColorSwatch` primitive and accepts any color string or a `Color` object.

## Import

```ts
import { ColorSwatch } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <ColorSwatch color="#ff0000" label="Red" />
</template>
```

You can also pass a parsed `Color` value from reka-ui:

```vue
<template>
  <ColorSwatch :color="color" label="Brand" />
</template>

<script setup lang="ts">
import { parseColor } from 'reka-ui'

const color = parseColor('hsl(220, 90%, 56%)')
</script>
```

## Shapes & Sizes

```vue
<template>
  <ColorSwatch color="#22c55e" shape="circle" size="sm" />
  <ColorSwatch color="#22c55e" shape="square" size="lg" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `color` | `string \| Color` | – | Color to display (any CSS color string or a reka-ui `Color`) |
| `label` | `string` | – | Accessible label for the swatch |
| `shape` | `'circle' \| 'square'` | `'circle'` | Swatch shape |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Swatch size |
| `class` | `string` | – | Additional CSS classes |

## Compound Components

| Component | Description |
|-----------|-------------|
| `ColorSwatch.Root` | The swatch element (same as `ColorSwatch`) |

## Customization

The resolved color is normalized to an RGB string and exposed through the `--color-swatch-current` CSS variable on the element (`data-slot="color-swatch"`), so you can build overlays or borders that reference the current color.
