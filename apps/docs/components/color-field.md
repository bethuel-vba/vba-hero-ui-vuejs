# Color Field

A text input for typing color values, built on reka-ui's `ColorField`. Bind a color value with `v-model` and optionally restrict editing to a single channel. Composes the Color Input Group parts for adornments.

## Import

```ts
import { ColorField } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <ColorField v-model="color">
    <ColorField.Group>
      <ColorField.Prefix>#</ColorField.Prefix>
      <ColorField.Input />
    </ColorField.Group>
  </ColorField>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { parseColor } from 'reka-ui'

const color = ref(parseColor('#ff0000'))
</script>
```

## Single Channel

```vue
<template>
  <ColorField v-model="color" channel="hue" :step="1">
    <ColorField.Group>
      <ColorField.Input />
      <ColorField.Suffix>°</ColorField.Suffix>
    </ColorField.Group>
  </ColorField>
</template>
```

## Props (`ColorField` / `ColorField.Root`)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string \| Color` | – | Controlled color value (`v-model`) |
| `defaultValue` | `string \| Color` | – | Uncontrolled initial value |
| `colorSpace` | `ColorSpace` | – | Color space of the value |
| `channel` | `ColorChannel` | – | Restrict editing to a single channel |
| `placeholder` | `string` | – | Input placeholder text |
| `disabled` | `boolean` | `false` | Disable the field |
| `readonly` | `boolean` | `false` | Make the field read-only |
| `disableWheelChange` | `boolean` | `false` | Disable value changes via mouse wheel |
| `locale` | `string` | – | Locale used for parsing/formatting |
| `step` | `number` | – | Step increment for channel values |
| `required` | `boolean` | `false` | Mark the field as required |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `class` | `string` | – | Additional CSS classes |

## Compound Components

| Component | Description |
|-----------|-------------|
| `ColorField.Input` | The reka-ui color field input element |
| `ColorField.Group` | Input group container (from Color Input Group) |
| `ColorField.Prefix` | Leading adornment slot |
| `ColorField.Suffix` | Trailing adornment slot |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired when the value changes (`v-model`) |
| `update:color` | `Color` | Fired with the reka-ui `Color` object |

## Customization

The root carries `data-slot="color-field"` (and `data-required` when `required` is set). The input renders with `data-slot="color-input-group-input"`. Pass `class` to any part to extend styling.
