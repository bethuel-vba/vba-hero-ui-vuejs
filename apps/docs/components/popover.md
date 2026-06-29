# Popover

A floating panel anchored to a trigger element, built on `reka-ui`.

## Import

```ts
import { Popover } from 'vba-heroui-vue'
```

## Usage

The trigger goes in the `#trigger` slot; the panel content is the default slot.

```vue
<script setup lang="ts">
import { Popover, Button } from 'vba-heroui-vue'
</script>

<template>
  <Popover>
    <template #trigger>
      <Button>Open popover</Button>
    </template>
    <div>
      <p>Popover content goes here.</p>
    </div>
  </Popover>
</template>
```

## Placement

Control where the panel appears with `side` and `align`.

```vue
<template>
  <Popover side="top" align="start" :side-offset="8">
    <template #trigger>
      <Button>Top start</Button>
    </template>
    <p>Aligned to the top-start.</p>
  </Popover>
</template>
```

## Controlled Open State

The popover emits `update:open`, so bind with `v-model:open`.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Popover, Button } from 'vba-heroui-vue'

const open = ref(false)
</script>

<template>
  <Popover v-model:open="open">
    <template #trigger>
      <Button>Toggle</Button>
    </template>
    <p>Open state is {{ open }}.</p>
  </Popover>
</template>
```

## Slots

| Slot | Description |
|------|-------------|
| `trigger` | Element that toggles the popover (rendered `as-child`) |
| default | Popover panel content |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | — | Controlled open state (use with `v-model:open`) |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Side of the trigger to render against |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Alignment along the trigger |
| `sideOffset` | `number` | `4` | Distance in pixels from the trigger |
| `class` | `string` | — | Extra class applied to the panel |

Any additional attributes are forwarded to the underlying panel content.

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:open` | `boolean` | Fired when the open state changes |

## Customization

The panel carries the `.popover` class. Override it or pass your own via the `class` prop:

```vue
<template>
  <Popover class="my-popover">
    <template #trigger>
      <Button>Custom</Button>
    </template>
    <p>Styled panel.</p>
  </Popover>
</template>
```
