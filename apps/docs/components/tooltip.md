# Tooltip

A hover/focus tooltip that wraps any trigger element. Built on `reka-ui`.

## Import

```ts
import { Tooltip } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { Tooltip, Button } from 'vba-heroui-vue'
</script>

<template>
  <Tooltip content="Save your changes">
    <Button>Save</Button>
  </Tooltip>
</template>
```

The trigger is the default slot; the tooltip text is set via the `content` prop.

## Rich Content

For more than plain text, use the `content` slot instead of the prop.

```vue
<template>
  <Tooltip>
    <Button>Hover me</Button>
    <template #content>
      <strong>Pro tip:</strong> you can use markup here.
    </template>
  </Tooltip>
</template>
```

## Placement

```vue
<template>
  <Tooltip content="Top" side="top" align="center">
    <Button>Top</Button>
  </Tooltip>
  <Tooltip content="Right start" side="right" align="start">
    <Button>Right</Button>
  </Tooltip>
</template>
```

## Delay

`delay` controls the open delay in milliseconds.

```vue
<template>
  <Tooltip content="Instant" :delay="0">
    <Button>No delay</Button>
  </Tooltip>
</template>
```

## Disabled

```vue
<template>
  <Tooltip content="Hidden" disabled>
    <Button>No tooltip</Button>
  </Tooltip>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string` | — | Tooltip text (overridden by the `content` slot) |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Side of the trigger to render on |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Alignment along the chosen side |
| `delay` | `number` | `400` | Open delay in milliseconds |
| `disabled` | `boolean` | `false` | Disable the tooltip |

## Slots

| Slot | Description |
|------|-------------|
| `default` | The trigger element |
| `content` | Tooltip body (takes precedence over the `content` prop) |
