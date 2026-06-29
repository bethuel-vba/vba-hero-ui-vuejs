# Color Swatch Picker

A selectable grid or stack of color swatches built on reka-ui's `ColorSwatchPicker`. Bind the selected color (or array of colors) with `v-model`.

## Import

```ts
import { ColorSwatchPicker } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <ColorSwatchPicker v-model="selected">
    <ColorSwatchPicker.Item
      v-for="c in colors"
      :key="c"
      :value="c"
    >
      <ColorSwatchPicker.Swatch />
      <ColorSwatchPicker.Indicator />
    </ColorSwatchPicker.Item>
  </ColorSwatchPicker>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const colors = ['#ef4444', '#22c55e', '#3b82f6', '#eab308']
const selected = ref('#3b82f6')
</script>
```

## Multiple Selection

```vue
<template>
  <ColorSwatchPicker v-model="selected" multiple layout="stack">
    <!-- items -->
  </ColorSwatchPicker>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref<string[]>(['#ef4444'])
</script>
```

## Props (`ColorSwatchPicker` / `ColorSwatchPicker.Root`)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string \| string[]` | – | Selected value(s) (`v-model`) |
| `defaultValue` | `string \| string[]` | – | Uncontrolled initial value |
| `multiple` | `boolean` | `false` | Allow selecting multiple swatches |
| `orientation` | `'horizontal' \| 'vertical'` | – | Layout orientation |
| `dir` | `'ltr' \| 'rtl'` | – | Text/layout direction |
| `disabled` | `boolean` | `false` | Disable the whole picker |
| `layout` | `'grid' \| 'stack'` | `'grid'` | Arrangement of swatches |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Swatch size |
| `variant` | `'circle' \| 'square'` | `'circle'` | Swatch shape |
| `class` | `string` | – | Additional CSS classes |

## Props (`ColorSwatchPicker.Item`)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | – (required) | Color value for this item |
| `disabled` | `boolean` | `false` | Disable this item |
| `class` | `string` | – | Additional CSS classes |

## Compound Components

| Component | Description |
|-----------|-------------|
| `ColorSwatchPicker.Item` | A selectable swatch item (holds a `value`) |
| `ColorSwatchPicker.Swatch` | Renders the color fill inside an item |
| `ColorSwatchPicker.Indicator` | Selection indicator (default checkmark icon) |

`Swatch` and `Indicator` accept a `class` prop.

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string \| string[]` | Fired when the selection changes (`v-model`) |

## Customization

Sizing and shape are driven by the root `size`/`variant` props and shared with child parts via context. Each item exposes the current value as the `--color-swatch-current` CSS variable. Style the `data-slot` attributes (`color-swatch-picker`, `color-swatch-picker-item`, `color-swatch-picker-swatch`, `color-swatch-picker-indicator`).
