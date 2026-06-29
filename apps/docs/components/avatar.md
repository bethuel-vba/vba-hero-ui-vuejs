# Avatar

Displays a user image with an automatic text fallback when the image is missing or fails to load.

## Import

```ts
import { Avatar } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Avatar src="/users/jane.jpg" alt="Jane Doe" />
</template>
```

## Fallback

When `src` is absent or the image errors, the `fallback` text is shown (truncated to its first two uppercased characters). A `default` slot can override the fallback content entirely.

```vue
<template>
  <Avatar fallback="Jane Doe" />

  <Avatar>
    <svg>...</svg>
  </Avatar>
</template>
```

## Sizes

```vue
<template>
  <Avatar size="sm" fallback="SM" />
  <Avatar size="md" fallback="MD" />
  <Avatar size="lg" fallback="LG" />
</template>
```

## Variants and Colors

`color` applies to the fallback state.

```vue
<template>
  <Avatar variant="default" fallback="AB" />
  <Avatar variant="soft" color="accent" fallback="AB" />
  <Avatar variant="soft" color="success" fallback="AB" />
  <Avatar variant="soft" color="danger" fallback="AB" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Avatar size |
| `variant` | `'default' \| 'soft'` | `'default'` | Visual style |
| `color` | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Fallback color |
| `src` | `string` | — | Image URL |
| `alt` | `string` | — | Image alt text (falls back to `fallback`) |
| `fallback` | `string` | — | Text shown when no image is available |
| `class` | `string` | — | Additional CSS classes |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Custom fallback content shown when no image is rendered |
