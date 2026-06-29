# Meter

Displays a measurement within a known range, such as disk usage or password strength.

## Import

```ts
import { Meter } from 'vba-heroui-vue'
```

`Meter` works as a single component out of the box, and is also a compound component exposing `Meter.Track`, `Meter.Fill`, and `Meter.Output` for custom layouts.

## Usage

```vue
<template>
  <Meter :value="72" label="Storage used" />
</template>
```

The default rendering includes an accessible `role="meter"` element with a track and fill. The fill width is computed from `value` relative to `minValue`/`maxValue`.

## Colors

```vue
<template>
  <Meter :value="40" color="accent" label="Accent" />
  <Meter :value="60" color="success" label="Success" />
  <Meter :value="80" color="warning" label="Warning" />
  <Meter :value="95" color="danger" label="Danger" />
</template>
```

## Custom Range and Output

The default slot exposes `percentage` and `valueText`, letting you render a label alongside the bar using the compound parts.

```vue
<script setup lang="ts">
import { Meter } from 'vba-heroui-vue'
</script>

<template>
  <Meter :value="3" :min-value="0" :max-value="5" label="Rating">
    <template #default="{ percentage, valueText }">
      <Meter.Output>{{ valueText }}</Meter.Output>
      <Meter.Track>
        <Meter.Fill :percentage="percentage" />
      </Meter.Track>
    </template>
  </Meter>
</template>
```

## Props

### Meter (Root)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | `0` | Current value |
| `minValue` | `number` | `0` | Lower bound of the range |
| `maxValue` | `number` | `100` | Upper bound of the range |
| `color` | `'accent' \| 'success' \| 'warning' \| 'danger'` | `'accent'` | Fill color |
| `label` | `string` | – | Accessible label (`aria-label`) |
| `valueText` | `string` | – | Custom value text for screen readers (defaults to `"<pct>%"`) |
| `class` | `string` | – | Additional classes |

### Meter.Fill

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `percentage` | `number` | `0` | Fill width as a percentage |
| `class` | `string` | – | Additional classes |

### Meter.Track / Meter.Output

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | – | Additional classes |

## Slots

| Slot | Props | Description |
|------|-------|-------------|
| `default` | `{ percentage: number, valueText: string }` | Replace the default track/fill rendering |
