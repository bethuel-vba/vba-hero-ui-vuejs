# Separator

A thin dividing line between content, horizontal or vertical.

## Import

```ts
import { Separator } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <p>Section one</p>
  <Separator />
  <p>Section two</p>
</template>
```

## Orientation

```vue
<template>
  <Separator orientation="horizontal" />

  <div style="display: flex; height: 2rem;">
    <span>Left</span>
    <Separator orientation="vertical" />
    <span>Right</span>
  </div>
</template>
```

## Semantics

By default the separator is `decorative` and rendered with `role="none"`. Set `:decorative="false"` to expose it as a semantic `role="separator"` with the matching `aria-orientation`.

```vue
<template>
  <Separator :decorative="false" orientation="vertical" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout direction (also set as `data-orientation`) |
| `decorative` | `boolean` | `true` | When `true`, uses `role="none"`; when `false`, exposes `role="separator"` with `aria-orientation` |
| `class` | `string` | — | Additional CSS classes |
