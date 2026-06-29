# Button

A versatile button component with multiple variants and sizes.

## Import

```ts
import { Button } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Button>Click me</Button>
</template>
```

## Variants

```vue
<template>
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="tertiary">Tertiary</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="danger">Danger</Button>
  <Button variant="danger-soft">Danger Soft</Button>
</template>
```

## Sizes

```vue
<template>
  <Button size="sm">Small</Button>
  <Button size="md">Medium</Button>
  <Button size="lg">Large</Button>
</template>
```

## Loading State

```vue
<template>
  <Button :loading="isLoading" @click="doSomething">
    Save
  </Button>
</template>
```

## Disabled

```vue
<template>
  <Button disabled>Disabled</Button>
</template>
```

## As Link

```vue
<template>
  <Button as="a" href="/dashboard">Go to Dashboard</Button>
</template>
```

## Full Width

```vue
<template>
  <Button full-width>Full Width</Button>
</template>
```

## Icon Only

```vue
<template>
  <Button is-icon-only aria-label="Settings">
    <svg>...</svg>
  </Button>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'ghost' \| 'outline' \| 'danger' \| 'danger-soft'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `isIconOnly` | `boolean` | `false` | Square icon button |
| `disabled` | `boolean` | `false` | Disable interactions |
| `loading` | `boolean` | `false` | Show loading spinner |
| `as` | `string` | `'button'` | HTML element or component |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `click` | `MouseEvent` | Fired on click (not fired when disabled/loading) |

## Customization

Override CSS variables to customize the button:

```css
.my-button {
  --accent: oklch(0.65 0.22 150);  /* green accent */
}
```
