# Dropdown

A menu of actions anchored to a trigger, built on `reka-ui`.

## Import

```ts
import { Dropdown } from 'vba-heroui-vue'
```

## Usage

The trigger goes in the `#trigger` slot; menu items are the default slot. Items, separators, and labels are exposed as compound parts.

```vue
<script setup lang="ts">
import { Dropdown, Button } from 'vba-heroui-vue'
</script>

<template>
  <Dropdown>
    <template #trigger>
      <Button>Open menu</Button>
    </template>
    <Dropdown.Label>Account</Dropdown.Label>
    <Dropdown.Item>Profile</Dropdown.Item>
    <Dropdown.Item>Settings</Dropdown.Item>
    <Dropdown.Separator />
    <Dropdown.Item danger>Sign out</Dropdown.Item>
  </Dropdown>
</template>
```

## Compound Parts

| Part | Description |
|------|-------------|
| `Dropdown.Item` | A selectable menu item |
| `Dropdown.Separator` | A horizontal divider between items |
| `Dropdown.Label` | A non-interactive section label |

These are also available as named imports: `DropdownItem`, `DropdownSeparator`, `DropdownLabel`.

## Placement

```vue
<template>
  <Dropdown side="bottom" align="end">
    <template #trigger>
      <Button>Aligned end</Button>
    </template>
    <Dropdown.Item>Action</Dropdown.Item>
  </Dropdown>
</template>
```

## Controlled Open State

The dropdown emits `update:open`, so bind with `v-model:open`.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Dropdown, Button } from 'vba-heroui-vue'

const open = ref(false)
</script>

<template>
  <Dropdown v-model:open="open">
    <template #trigger>
      <Button>Menu</Button>
    </template>
    <Dropdown.Item>Item</Dropdown.Item>
  </Dropdown>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | — | Controlled open state (use with `v-model:open`) |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Side of the trigger to render against |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | Alignment along the trigger |

Additional attributes are forwarded to the menu content.

### `Dropdown.Item` Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `danger` | `boolean` | `false` | Apply destructive styling |
| `disabled` | `boolean` | `false` | Disable the item |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:open` | `boolean` | Fired when the open state changes |

## Slots

| Slot | Description |
|------|-------------|
| `trigger` | Element that opens the menu (rendered `as-child`) |
| default | Menu items, separators, and labels |
