# Progress Bar

A horizontal bar that visualises completion toward a maximum value.

## Import

```ts
import { ProgressBar } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <ProgressBar :value="60" />
</template>
```

## Label and value

```vue
<template>
  <ProgressBar :value="40" label="Uploading" show-value />
</template>
```

## Colors

```vue
<template>
  <ProgressBar :value="50" color="accent" />
  <ProgressBar :value="50" color="success" />
  <ProgressBar :value="50" color="warning" />
  <ProgressBar :value="50" color="danger" />
</template>
```

## Sizes

```vue
<template>
  <ProgressBar :value="50" size="sm" />
  <ProgressBar :value="50" size="md" />
  <ProgressBar :value="50" size="lg" />
</template>
```

## Custom max

```vue
<template>
  <ProgressBar :value="3" :max="5" show-value />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | `0` | Current value |
| `max` | `number` | `100` | Maximum value |
| `label` | `string` | — | Label shown above the bar |
| `showValue` | `boolean` | `false` | Show the percentage |
| `color` | `'accent' \| 'success' \| 'warning' \| 'danger'` | `'accent'` | Fill color |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Bar thickness |
| `class` | `string` | — | Additional classes merged onto the root |

## Customization

The bar renders with `progress-bar` plus `progress-bar--{color}` and
`progress-bar--{size}` modifiers, and uses `progress-bar__track` /
`progress-bar__fill` for the inner elements. Override these in your theme.
