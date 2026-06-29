# Drawer

A slide-in panel anchored to an edge of the screen, with composable sections. Built on `reka-ui`.

## Import

```ts
import { Drawer } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Drawer, Button } from 'vba-heroui-vue'

const open = ref(false)
</script>

<template>
  <Button @click="open = true">Open Drawer</Button>

  <Drawer v-model:open="open" placement="right">
    <Drawer.Header>
      <Drawer.Title>Settings</Drawer.Title>
    </Drawer.Header>
    <Drawer.Body>
      <p>Drawer content goes here.</p>
    </Drawer.Body>
    <Drawer.Footer>
      <Button variant="ghost" @click="open = false">Close</Button>
      <Button @click="open = false">Save</Button>
    </Drawer.Footer>
  </Drawer>
</template>
```

## Controlled Open State

The drawer is controlled via `v-model:open` (emits `update:open`). It closes on
backdrop click.

```vue
<template>
  <Drawer v-model:open="isOpen">
    <!-- ... -->
  </Drawer>
</template>
```

## Trigger

Provide a trigger through the `trigger` slot.

```vue
<template>
  <Drawer v-model:open="open">
    <template #trigger>
      <Button @click="open = true">Open</Button>
    </template>

    <Drawer.Body>Content</Drawer.Body>
  </Drawer>
</template>
```

## Placement

```vue
<template>
  <Drawer v-model:open="open" placement="left" />
  <Drawer v-model:open="open" placement="right" />
  <Drawer v-model:open="open" placement="bottom" />
</template>
```

## Sub-components

| Component | Description |
|-----------|-------------|
| `Drawer.Header` | Top section wrapper |
| `Drawer.Title` | Accessible title (`reka-ui` `DialogTitle`) |
| `Drawer.Body` | Main content area |
| `Drawer.Footer` | Bottom action area |
| `Drawer.Close` | Element that closes the drawer (`reka-ui` `DialogClose`) |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | — | Open state (use with `v-model:open`) |
| `placement` | `'left' \| 'right' \| 'bottom'` | `'right'` | Edge the panel slides from |
| `class` | `string` | — | Extra classes for the panel |

Additional attributes are forwarded to the panel (`DialogContent`).

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:open` | `boolean` | Emitted when the open state changes (backdrop click or trigger) |

## Slots

| Slot | Description |
|------|-------------|
| `trigger` | Rendered outside the portal to open the drawer |
| `default` | Panel content (typically `Drawer.Header`/`Body`/`Footer`) |
