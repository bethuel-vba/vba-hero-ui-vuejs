# Color Picker

A popover-based color picker that composes the other color primitives (area, slider, field, swatch) into a complete picking experience. Built on reka-ui's `Popover`.

## Import

```ts
import {
  ColorPicker,
  ColorArea,
  ColorSlider,
  ColorField,
  ColorSwatch,
} from 'vba-heroui-vue'
```

## Usage

A full composition: a trigger swatch opens a popover containing a color area, a hue slider, and a hex field. All parts share one `v-model` color value.

```vue
<template>
  <ColorPicker>
    <ColorPicker.Trigger>
      <ColorSwatch :color="color" label="Pick a color" />
    </ColorPicker.Trigger>

    <ColorPicker.Popover>
      <ColorArea v-model="color" x-channel="saturation" y-channel="brightness">
        <ColorArea.Thumb />
      </ColorArea>

      <ColorSlider v-model="color" channel="hue">
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>

      <ColorField v-model="color">
        <ColorField.Group>
          <ColorField.Prefix>#</ColorField.Prefix>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
    </ColorPicker.Popover>
  </ColorPicker>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { parseColor } from 'reka-ui'

const color = ref(parseColor('hsb(219, 58%, 93%)'))
</script>
```

## Controlled Open State

```vue
<template>
  <ColorPicker v-model:open="open">
    <ColorPicker.Trigger>Open</ColorPicker.Trigger>
    <ColorPicker.Popover side="bottom" align="start">
      <!-- picker contents -->
    </ColorPicker.Popover>
  </ColorPicker>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
</script>
```

## Props (`ColorPicker` / `ColorPicker.Root`)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | – | Controlled open state (`v-model:open`) |
| `defaultOpen` | `boolean` | – | Uncontrolled initial open state |
| `class` | `string` | – | Additional CSS classes |

## Props (`ColorPicker.Popover`)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Preferred side of the trigger |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | Alignment against the trigger |
| `sideOffset` | `number` | `4` | Distance in px from the trigger |
| `class` | `string` | – | Additional CSS classes |

## Compound Components

| Component | Description |
|-----------|-------------|
| `ColorPicker.Trigger` | Element that opens the popover (accepts a `class` prop) |
| `ColorPicker.Popover` | Portalled popover content holding the picker UI |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:open` | `boolean` | Fired when the popover opens or closes (`v-model:open`) |

> The picker itself does not own a color value — color state lives on the nested `ColorArea`, `ColorSlider`, and `ColorField` components. Share one `v-model` ref across them to keep them in sync.

## Customization

The root renders with `data-slot="color-picker"`, the trigger with `data-slot="color-picker-trigger"`, and the popover with `data-slot="color-picker-popover"`. Pass a `class` to any part or target the `data-slot` attributes to customize layout and appearance.
