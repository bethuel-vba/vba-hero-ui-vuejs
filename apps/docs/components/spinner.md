# Spinner

An animated loading indicator with an accessible label.

## Import

```ts
import { Spinner } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Spinner />
</template>
```

## Sizes

```vue
<template>
  <Spinner size="sm" />
  <Spinner size="md" />
  <Spinner size="lg" />
  <Spinner size="xl" />
</template>
```

## Colors

```vue
<template>
  <Spinner color="current" />
  <Spinner color="accent" />
  <Spinner color="success" />
  <Spinner color="warning" />
  <Spinner color="danger" />
</template>
```

## Accessible Label

The spinner renders with `role="status"`. Provide a `label` to customize the screen-reader text (defaults to `"Loading"`).

```vue
<template>
  <Spinner label="Loading results" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Spinner size |
| `color` | `'current' \| 'accent' \| 'danger' \| 'success' \| 'warning'` | `'accent'` | Spinner color (`current` inherits `currentColor`) |
| `label` | `string` | `'Loading'` | Accessible label exposed via `aria-label` |
| `class` | `string` | — | Additional CSS classes |
