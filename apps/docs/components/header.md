# Header

A semantic `<header>` landmark wrapper for page or section headers.

## Import

```ts
import { Header } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Header>
    <h1>Dashboard</h1>
    <nav><!-- navigation --></nav>
  </Header>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | – | Additional CSS classes |

## Customization

Renders a native `<header>` element with the `header` class and a `data-slot="header"` attribute. Add your own classes via the `class` prop, which are merged with the base class.
