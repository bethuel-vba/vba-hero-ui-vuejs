# Color Slider

A single-channel color slider (hue, saturation, alpha, etc.) built on reka-ui's `ColorSlider`. Bind a color value with `v-model` and choose the channel to edit.

## Import

```ts
import { ColorSlider } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <ColorSlider v-model="color" channel="hue">
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
    <ColorSlider.Output />
  </ColorSlider>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { parseColor } from 'reka-ui'

const color = ref(parseColor('hsl(220, 90%, 56%)'))
</script>
```

## Orientation

```vue
<template>
  <ColorSlider v-model="color" channel="lightness" orientation="vertical">
    <ColorSlider.Track>
      <ColorSlider.Thumb />
    </ColorSlider.Track>
  </ColorSlider>
</template>
```

## Props (`ColorSlider` / `ColorSlider.Root`)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string \| Color` | – | Controlled color value (`v-model`) |
| `defaultValue` | `string \| Color` | – | Uncontrolled initial value |
| `colorSpace` | `ColorSpace` | – | Color space of the value |
| `channel` | `ColorChannel` | – (required) | Channel the slider edits (e.g. `'hue'`, `'alpha'`) |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Slider orientation |
| `dir` | `'ltr' \| 'rtl'` | – | Text/layout direction |
| `inverted` | `boolean` | `false` | Invert the slider direction |
| `disabled` | `boolean` | `false` | Disable interactions |
| `step` | `number` | – | Step increment |
| `class` | `string` | – | Additional CSS classes |

## Compound Components

| Component | Description |
|-----------|-------------|
| `ColorSlider.Track` | The slider track (shows the channel gradient) |
| `ColorSlider.Thumb` | The draggable handle |
| `ColorSlider.Output` | Renders an `<output>` element for the current value |

Each part accepts a `class` prop for styling.

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string \| Color` | Fired when the value changes (`v-model`) |
| `update:color` | `Color` | Fired with the reka-ui `Color` object |
| `change` | `string` | Fired on value change |
| `changeEnd` | `string` | Fired when dragging ends |

## Customization

The parts expose `data-slot` attributes (`color-slider`, `color-slider-track`, `color-slider-thumb`, `color-slider-output`). Pass a `class` to any part or target the data slots to customize the appearance.
