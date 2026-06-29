# Color Area

A two-dimensional color picking surface (e.g. saturation/brightness) built on reka-ui's `ColorArea`. Colors are passed and updated through `v-model` using reka-ui color values.

## Import

```ts
import { ColorArea } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <ColorArea v-model="color" x-channel="saturation" y-channel="brightness">
    <ColorArea.Thumb />
  </ColorArea>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { parseColor } from 'reka-ui'

const color = ref(parseColor('hsb(219, 58%, 93%)'))
</script>
```

## Compound Components

```vue
<template>
  <ColorArea.Root v-model="color" :show-dots="true">
    <ColorArea.Thumb />
  </ColorArea.Root>
</template>
```

## Props (`ColorArea` / `ColorArea.Root`)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string \| Color` | – | Controlled color value (`v-model`) |
| `defaultValue` | `string \| Color` | – | Uncontrolled initial value |
| `colorSpace` | `ColorSpace` | – | Color space (e.g. `'hsb'`, `'hsl'`, `'rgb'`) |
| `xChannel` | `ColorChannel` | – | Channel mapped to the X axis |
| `yChannel` | `ColorChannel` | – | Channel mapped to the Y axis |
| `disabled` | `boolean` | `false` | Disable interactions |
| `xName` | `string` | – | Form field name for the X channel |
| `yName` | `string` | – | Form field name for the Y channel |
| `showDots` | `boolean` | `false` | Show a dotted background pattern |
| `class` | `string` | – | Additional CSS classes |

## Props (`ColorArea.Thumb`)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | – | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired when the value changes (`v-model`) |
| `update:color` | `Color` | Fired with the reka-ui `Color` object |
| `change` | `string` | Fired on value change |
| `changeEnd` | `string` | Fired when dragging ends |

## Customization

The area exposes the gradient background through the `--color-area-background` CSS variable, and the thumb reflects the current color via `--color-area-thumb-color`. Style the `data-slot="color-area"` and `data-slot="color-area-thumb"` elements as needed.
