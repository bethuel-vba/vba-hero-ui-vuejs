# Alert Dialog

A modal dialog that interrupts the user to confirm a destructive or important action. Built on `reka-ui`.

## Import

```ts
import { AlertDialog } from 'vba-heroui-vue'
```

## Usage

The trigger goes in the `#trigger` slot; the dialog body is the default slot. The trigger and the action/cancel buttons are exposed as compound parts.

```vue
<script setup lang="ts">
import { AlertDialog, Button } from 'vba-heroui-vue'
</script>

<template>
  <AlertDialog>
    <template #trigger>
      <AlertDialog.Trigger as-child>
        <Button variant="danger">Delete account</Button>
      </AlertDialog.Trigger>
    </template>

    <AlertDialog.Header>
      <AlertDialog.Icon status="danger" />
      <AlertDialog.Heading>Delete account?</AlertDialog.Heading>
    </AlertDialog.Header>

    <AlertDialog.Body>
      This action is permanent and cannot be undone.
    </AlertDialog.Body>

    <AlertDialog.Footer>
      <AlertDialog.Cancel as-child>
        <Button variant="outline">Cancel</Button>
      </AlertDialog.Cancel>
      <AlertDialog.Action as-child>
        <Button variant="danger">Delete</Button>
      </AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog>
</template>
```

## Compound Parts

| Part | Description |
|------|-------------|
| `AlertDialog.Trigger` | Element that opens the dialog |
| `AlertDialog.Header` | Top section wrapping icon and heading |
| `AlertDialog.Heading` | Accessible dialog title |
| `AlertDialog.Icon` | Status icon (defaults to a danger glyph) |
| `AlertDialog.Body` | Dialog description / content |
| `AlertDialog.Footer` | Bottom action area |
| `AlertDialog.Action` | Confirms the action and closes the dialog |
| `AlertDialog.Cancel` | Dismisses the dialog without acting |

These are also available as named imports: `AlertDialogTrigger`, `AlertDialogHeader`, `AlertDialogHeading`, `AlertDialogBody`, `AlertDialogFooter`, `AlertDialogIcon`, `AlertDialogAction`, `AlertDialogCancel`.

## Size, Placement & Backdrop

```vue
<template>
  <AlertDialog size="lg" placement="center" backdrop="blur">
    <template #trigger>
      <AlertDialog.Trigger as-child>
        <Button>Open</Button>
      </AlertDialog.Trigger>
    </template>
    <AlertDialog.Body>Large, centered, blurred backdrop.</AlertDialog.Body>
  </AlertDialog>
</template>
```

## Controlled Open State

The dialog emits `update:open`, so bind with `v-model:open`. Use `default-open` for an uncontrolled initial state.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { AlertDialog, Button } from 'vba-heroui-vue'

const open = ref(false)
</script>

<template>
  <AlertDialog v-model:open="open">
    <AlertDialog.Body>Open state is {{ open }}.</AlertDialog.Body>
  </AlertDialog>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | — | Controlled open state (use with `v-model:open`) |
| `defaultOpen` | `boolean` | — | Initial open state when uncontrolled |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'cover'` | `'md'` | Dialog width |
| `placement` | `'auto' \| 'top' \| 'center' \| 'bottom'` | `'auto'` | Vertical position |
| `backdrop` | `'opaque' \| 'blur' \| 'transparent'` | `'opaque'` | Overlay style |

### `AlertDialog.Icon` Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `status` | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger'` | `'danger'` | Icon color theme |
| `class` | `string` | — | Extra class |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:open` | `boolean` | Fired when the open state changes |

## Customization

Sections expose `data-slot` attributes (`alert-dialog-header`, `alert-dialog-heading`, `alert-dialog-body`, `alert-dialog-footer`, `alert-dialog-icon`) and BEM-style classes (`.alert-dialog__dialog`, `.alert-dialog__backdrop`, etc.) for targeted styling. The dialog and backdrop also carry size/backdrop modifier classes such as `.alert-dialog__dialog--lg` and `.alert-dialog__backdrop--blur`.
