# Slider

A control for selecting a numeric value or range by dragging one or more thumbs along a track.

## Import

```ts
import { Slider } from 'vba-heroui-vue'
```

## Usage

`modelValue` is always a `number[]`, even for a single thumb.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Slider } from 'vba-heroui-vue'

const value = ref([50])
</script>

<template>
  <Slider v-model="value" :min="0" :max="100" :step="1" />
</template>
```

## Range

Provide two values to render a range slider with two thumbs.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Slider } from 'vba-heroui-vue'

const range = ref([20, 80])
</script>

<template>
  <Slider v-model="range" :min-steps-between-thumbs="1" />
</template>
```

## Label and Output

```vue
<template>
  <Slider v-model="value" label="Volume" show-output />
</template>
```

## Orientation

```vue
<template>
  <Slider v-model="value" orientation="vertical" />
</template>
```

## Composition

For full control over markup, use the compound parts exposed via `Object.assign`. Each part maps to a `data-slot` styled element.

```vue
<template>
  <Slider.Root v-model="value" class="slider">
    <Slider.Output>{{ value.join(' – ') }}</Slider.Output>
    <Slider.Track>
      <Slider.Fill />
      <Slider.Thumb />
    </Slider.Track>
  </Slider.Root>
</template>
```

Available parts: `Slider.Root`, `Slider.Output`, `Slider.Track`, `Slider.Fill`, `Slider.Thumb`. They are also exported individually as `SliderRoot`, `SliderOutput`, `SliderTrack`, `SliderFill`, and `SliderThumb`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `number[]` | — | Current value(s) (use with `v-model`) |
| `defaultValue` | `number[]` | — | Initial value(s) when uncontrolled |
| `min` | `number` | `0` | Minimum value |
| `max` | `number` | `100` | Maximum value |
| `step` | `number` | `1` | Step increment |
| `minStepsBetweenThumbs` | `number` | — | Minimum steps between adjacent thumbs |
| `disabled` | `boolean` | `false` | Disable interactions |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Track direction |
| `inverted` | `boolean` | — | Invert the direction of the slider |
| `name` | `string` | — | Form field name |
| `label` | `string` | — | Render a label above the track |
| `showOutput` | `boolean` | — | Render the current value as an output |
| `class` | `string` | — | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `number[] \| undefined` | Fired continuously as the value changes |
| `valueCommit` | `number[]` | Fired when the user finishes interacting (commit) |
