# Progress Circle

A circular (radial) progress indicator.

## Import

```ts
import { ProgressCircle } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <ProgressCircle :value="60" />
</template>
```

## With value label

```vue
<template>
  <ProgressCircle :value="75" show-value />
</template>
```

## Colors

```vue
<template>
  <ProgressCircle :value="50" color="accent" />
  <ProgressCircle :value="50" color="success" />
  <ProgressCircle :value="50" color="warning" />
  <ProgressCircle :value="50" color="danger" />
</template>
```

## Size and stroke

```vue
<template>
  <ProgressCircle :value="50" :size="80" :stroke-width="6" show-value />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | `0` | Current value |
| `max` | `number` | `100` | Maximum value |
| `size` | `number` | `48` | Diameter in px |
| `strokeWidth` | `number` | `3` | Stroke thickness in px |
| `color` | `'accent' \| 'success' \| 'warning' \| 'danger'` | `'accent'` | Fill color |
| `showValue` | `boolean` | `false` | Show the percentage in the center |
| `label` | `string` | — | Accessible label (`aria-label`) |
| `class` | `string` | — | Additional classes merged onto the root |

## Customization

The component renders with `progress-circle` plus `progress-circle--{color}`
modifiers, and uses `progress-circle__svg`, `progress-circle__track`,
`progress-circle__fill`, and `progress-circle__label`. Override these in your
theme.
