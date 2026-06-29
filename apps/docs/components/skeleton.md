# Skeleton

A placeholder block used to indicate loading content. Decorative by default (`aria-hidden`).

## Import

```ts
import { Skeleton } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Skeleton width="100%" height="1rem" />
</template>
```

## Sizing

`width` and `height` accept any CSS length and are applied inline. Compose multiple skeletons to mock out a layout.

```vue
<template>
  <div class="card">
    <Skeleton width="3rem" height="3rem" class="rounded-full" />
    <Skeleton width="60%" height="1rem" />
    <Skeleton width="40%" height="0.75rem" />
  </div>
</template>
```

## Conditional Loading

```vue
<template>
  <Skeleton v-if="loading" width="100%" height="2rem" />
  <p v-else>{{ content }}</p>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `width` | `string` | — | CSS width applied inline |
| `height` | `string` | — | CSS height applied inline |
| `class` | `string` | — | Additional CSS classes (e.g. for border radius) |

## Customization

Shape the skeleton with utility classes via `class` (for example `rounded-full` for an avatar placeholder). The `skeleton` base class provides the shimmer animation.
