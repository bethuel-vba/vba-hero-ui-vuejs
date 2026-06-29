# Chip

A compact element for tags, categories, or attributes, with optional start and end slots.

## Import

```ts
import { Chip } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Chip>Label</Chip>
</template>
```

## Start and End Slots

Use the `start` and `end` slots for icons or a close button.

```vue
<template>
  <Chip>
    <template #start>
      <svg>...</svg>
    </template>
    Vue
    <template #end>
      <button aria-label="Remove" @click="remove">x</button>
    </template>
  </Chip>
</template>
```

## Variants

```vue
<template>
  <Chip variant="primary">Primary</Chip>
  <Chip variant="secondary">Secondary</Chip>
  <Chip variant="tertiary">Tertiary</Chip>
  <Chip variant="soft">Soft</Chip>
</template>
```

## Colors and Sizes

```vue
<template>
  <Chip color="accent">Accent</Chip>
  <Chip color="success">Success</Chip>
  <Chip color="warning">Warning</Chip>
  <Chip color="danger">Danger</Chip>

  <Chip size="sm">Small</Chip>
  <Chip size="md">Medium</Chip>
  <Chip size="lg">Large</Chip>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'soft'` | `'secondary'` | Visual style |
| `color` | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Chip color |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Chip size |
| `class` | `string` | — | Additional CSS classes |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Chip label |
| `start` | Leading content (e.g. an icon) |
| `end` | Trailing content (e.g. a close button) |
