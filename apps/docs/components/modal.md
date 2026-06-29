# Modal

A dialog overlay with composable header, body, and footer sections. Built on `reka-ui`.

## Import

```ts
import { Modal } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Modal, Button } from 'vba-heroui-vue'

const open = ref(false)
</script>

<template>
  <Button @click="open = true">Open Modal</Button>

  <Modal v-model:open="open">
    <Modal.Header>
      <Modal.Heading>Confirm action</Modal.Heading>
      <Modal.Description>This action cannot be undone.</Modal.Description>
    </Modal.Header>
    <Modal.Body>
      <p>Are you sure you want to continue?</p>
    </Modal.Body>
    <Modal.Footer>
      <Button variant="ghost" @click="open = false">Cancel</Button>
      <Button @click="open = false">Confirm</Button>
    </Modal.Footer>
  </Modal>
</template>
```

## Controlled Open State

The modal is controlled via `v-model:open` (emits `update:open`). It also closes
on overlay click and on escape.

```vue
<template>
  <Modal v-model:open="isOpen">
    <!-- ... -->
  </Modal>
</template>
```

## Trigger

You can wire a trigger via the `trigger` slot or with `Modal.Trigger`, which
toggles the open state without manual wiring.

```vue
<template>
  <Modal v-model:open="open">
    <template #trigger>
      <Modal.Trigger as-child>
        <Button>Open</Button>
      </Modal.Trigger>
    </template>

    <Modal.Body>Content</Modal.Body>
  </Modal>
</template>
```

## Sizes

```vue
<template>
  <Modal v-model:open="open" size="xs" />
  <Modal v-model:open="open" size="sm" />
  <Modal v-model:open="open" size="md" />
  <Modal v-model:open="open" size="lg" />
  <Modal v-model:open="open" size="full" />
</template>
```

## Placement & Backdrop

```vue
<template>
  <Modal
    v-model:open="open"
    placement="center"
    backdrop="blur"
    scroll-behavior="inside"
  >
    <!-- ... -->
  </Modal>
</template>
```

## Sub-components

| Component | Description |
|-----------|-------------|
| `Modal.Trigger` | Element that opens the modal (`reka-ui` `DialogTrigger`) |
| `Modal.Header` | Top section wrapper |
| `Modal.Heading` | Accessible title (`reka-ui` `DialogTitle`) |
| `Modal.Description` | Accessible description (`reka-ui` `DialogDescription`) |
| `Modal.Body` | Main content area |
| `Modal.Footer` | Bottom action area |
| `Modal.Close` | Element that closes the modal (`reka-ui` `DialogClose`) |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | `false` | Open state (use with `v-model:open`) |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'full'` | `'md'` | Dialog width |
| `placement` | `'auto' \| 'top' \| 'center' \| 'bottom'` | `'auto'` | Vertical placement |
| `backdrop` | `'opaque' \| 'blur' \| 'transparent'` | `'opaque'` | Overlay style |
| `scrollBehavior` | `'inside' \| 'outside'` | `'inside'` | Where overflow scrolls |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:open` | `boolean` | Emitted when the open state changes (overlay click, escape, or trigger) |

## Slots

| Slot | Description |
|------|-------------|
| `trigger` | Rendered outside the portal to open the modal |
| `default` | Dialog content (typically `Modal.Header`/`Body`/`Footer`) |
