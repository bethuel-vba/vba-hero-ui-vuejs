# Menu

A list of selectable actions or options, with support for sections, separators, and single or multiple selection.

## Import

```ts
import { Menu } from 'vba-heroui-vue'
```

`Menu` is a compound component. The named exports `MenuItem`, `MenuSection`, and `MenuSeparator` are also available individually.

## Usage

```vue
<template>
  <Menu @update:model-value="onSelect">
    <Menu.Item value="new">New File</Menu.Item>
    <Menu.Item value="open">Open…</Menu.Item>
    <Menu.Separator />
    <Menu.Item value="delete" variant="danger">Delete</Menu.Item>
  </Menu>
</template>

<script setup lang="ts">
function onSelect(value: unknown) {
  console.log(value)
}
</script>
```

## Compound Parts

| Component | Description |
|-----------|-------------|
| `Menu` | Root container |
| `Menu.Item` | A selectable menu entry |
| `Menu.Section` | A labelled group of items |
| `Menu.Separator` | A visual divider (`role="separator"`) |

## Sections

```vue
<template>
  <Menu>
    <Menu.Section label="Account">
      <Menu.Item value="profile">Profile</Menu.Item>
      <Menu.Item value="billing">Billing</Menu.Item>
    </Menu.Section>
    <Menu.Separator />
    <Menu.Section label="Danger Zone">
      <Menu.Item value="logout" variant="danger">Log out</Menu.Item>
    </Menu.Section>
  </Menu>
</template>
```

## Selected State

Use `v-model` for two-way binding of the selected value(s). For a single uncontrolled default, use `default-value`.

```vue
<template>
  <Menu v-model="selected">
    <Menu.Item value="light" selectable>Light</Menu.Item>
    <Menu.Item value="dark" selectable>Dark</Menu.Item>
    <Menu.Item value="system" selectable>System</Menu.Item>
  </Menu>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref('system')
</script>
```

Set `selectable` on an item to render its selection indicator.

## Multiple Selection

```vue
<template>
  <Menu v-model="selected" selection-mode="multiple">
    <Menu.Item value="bold" selectable>Bold</Menu.Item>
    <Menu.Item value="italic" selectable>Italic</Menu.Item>
    <Menu.Item value="underline" selectable>Underline</Menu.Item>
  </Menu>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref<string[]>(['bold'])
</script>
```

`selection-mode="multiple"` and `multiple` are equivalent.

## Props

### Menu

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `AcceptableValue \| AcceptableValue[]` | — | Selected value(s) (`v-model`) |
| `defaultValue` | `AcceptableValue \| AcceptableValue[]` | — | Uncontrolled initial value |
| `selectionMode` | `'single' \| 'multiple'` | — | Selection behaviour |
| `multiple` | `boolean` | `false` | Allow multiple selection |
| `disabled` | `boolean` | `false` | Disable the whole menu |
| `highlightOnHover` | `boolean` | `true` | Highlight items on hover |

### Menu.Item

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `AcceptableValue` | — | Item value (required) |
| `disabled` | `boolean` | `false` | Disable this item |
| `variant` | `'default' \| 'danger'` | `'default'` | Visual style |
| `indicator` | `'checkmark' \| 'dot'` | `'checkmark'` | Selection indicator icon |
| `selectable` | `boolean` | `false` | Render a selection indicator |

### Menu.Section

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Section heading text |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `AcceptableValue \| AcceptableValue[]` | Fired when selection changes (`v-model`) |

## Slots

`Menu.Item` exposes an `indicator` slot to replace the default selection icon. `Menu.Section` exposes a `label` slot as an alternative to the `label` prop.

## Customization

Style via the emitted `data-slot` attributes (`menu`, `menu-item`, `menu-section`, `menu-item-indicator`) or override the `.menu`, `.menu__item`, and `.menu-section` classes. Danger items also expose `data-danger`.
