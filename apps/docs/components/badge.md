# Badge

A small status or count indicator. Use `BadgeAnchor` to overlay a badge on another element.

## Import

```ts
import { Badge, BadgeAnchor } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Badge>New</Badge>
</template>
```

## Anchored Badge

Wrap a target element with `BadgeAnchor` and give the `Badge` a `placement` to position it as an overlay.

```vue
<template>
  <BadgeAnchor>
    <Avatar src="/users/jane.jpg" alt="Jane" />
    <Badge color="danger" size="sm" placement="top-right">3</Badge>
  </BadgeAnchor>
</template>
```

## Variants

```vue
<template>
  <Badge variant="primary">Primary</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="soft">Soft</Badge>
</template>
```

## Colors and Sizes

```vue
<template>
  <Badge color="accent">Accent</Badge>
  <Badge color="success">Success</Badge>
  <Badge color="warning">Warning</Badge>
  <Badge color="danger">Danger</Badge>

  <Badge size="sm">Small</Badge>
  <Badge size="md">Medium</Badge>
  <Badge size="lg">Large</Badge>
</template>
```

## Props

### Badge

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'soft'` | `'primary'` | Visual style |
| `color` | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Badge color |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Badge size |
| `placement` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | — | Overlay position when used inside `BadgeAnchor` |
| `class` | `string` | — | Additional CSS classes |

### BadgeAnchor

`BadgeAnchor` takes no props; it renders a positioned wrapper and forwards attributes. Place the target element and the `Badge` inside its default slot.
