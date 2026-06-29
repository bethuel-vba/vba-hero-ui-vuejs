# Card

A container component with header, content, and footer sections.

## Import

```ts
import { Card } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Card>
    <Card.Header>
      <Card.Title>Card Title</Card.Title>
      <Card.Description>Card description goes here.</Card.Description>
    </Card.Header>
    <Card.Content>
      <p>Card content</p>
    </Card.Content>
    <Card.Footer>
      <Button>Action</Button>
    </Card.Footer>
  </Card>
</template>
```

## Variants

```vue
<template>
  <Card variant="default">Default (white)</Card>
  <Card variant="secondary">Secondary (slightly grey)</Card>
  <Card variant="tertiary">Tertiary (more grey)</Card>
  <Card variant="transparent">Transparent (no background)</Card>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'secondary' \| 'tertiary' \| 'transparent'` | `'default'` | Card background |
| `as` | `string` | `'div'` | HTML element |

## Sub-components

| Component | Description |
|-----------|-------------|
| `Card.Header` | Top section |
| `Card.Title` | Title text (`h3`) |
| `Card.Description` | Subtitle/description |
| `Card.Content` | Main content area |
| `Card.Footer` | Bottom action area |
