# Scroll Shadow

A scrollable container that fades in edge shadows to signal more content in the
scroll direction.

## Import

```ts
import { ScrollShadow } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <ScrollShadow class="max-h-64">
    <p v-for="i in 50" :key="i">Line {{ i }}</p>
  </ScrollShadow>
</template>
```

By default the shadows appear and disappear automatically as the user scrolls,
based on overflow detection.

## Orientation

```vue
<template>
  <ScrollShadow orientation="horizontal" class="max-w-md">
    <div class="flex gap-4">…</div>
  </ScrollShadow>
</template>
```

## Controlled visibility

Set `visibility` to anything other than `auto` to force the shadow state and
skip overflow tracking:

```vue
<template>
  <ScrollShadow visibility="both">…</ScrollShadow>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Scroll axis |
| `size` | `number` | `40` | Shadow size in px (sets `--scroll-shadow-size`) |
| `offset` | `number` | `0` | Px threshold before a shadow shows |
| `visibility` | `'auto' \| 'both' \| 'top' \| 'bottom' \| 'left' \| 'right' \| 'none'` | `'auto'` | Force shadow state; `auto` tracks overflow |
| `isEnabled` | `boolean` | `true` | Enable automatic overflow tracking |
| `class` | `string` | — | Additional classes merged onto the container |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `visibilityChange` | `'both' \| 'top' \| 'bottom' \| 'left' \| 'right' \| 'none'` | Fired (in `auto` mode) when the visible shadows change |

## Customization

The container renders with the `scroll-shadow` class plus
`scroll-shadow--top` / `--bottom` / `--both` modifiers, and sets the
`--scroll-shadow-size` CSS variable. Override these to restyle the fade.
