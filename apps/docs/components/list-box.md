# ListBox

A selectable list of options with support for sections, single or multiple selection, and horizontal or vertical orientation.

## Import

```ts
import { ListBox } from 'vba-heroui-vue'
```

`ListBox` is a compound component. The named exports `ListBoxItem` and `ListBoxSection` are also available individually.

## Usage

```vue
<template>
  <ListBox v-model="selected">
    <ListBox.Item value="apple">Apple</ListBox.Item>
    <ListBox.Item value="banana">Banana</ListBox.Item>
    <ListBox.Item value="cherry">Cherry</ListBox.Item>
  </ListBox>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref('apple')
</script>
```

## Compound Parts

| Component | Description |
|-----------|-------------|
| `ListBox` | Root container |
| `ListBox.Item` | A selectable option |
| `ListBox.Section` | A labelled group of items |

## Sections

```vue
<template>
  <ListBox>
    <ListBox.Section label="Fruits">
      <ListBox.Item value="apple">Apple</ListBox.Item>
      <ListBox.Item value="banana">Banana</ListBox.Item>
    </ListBox.Section>
    <ListBox.Section label="Vegetables">
      <ListBox.Item value="carrot">Carrot</ListBox.Item>
      <ListBox.Item value="pea">Pea</ListBox.Item>
    </ListBox.Section>
  </ListBox>
</template>
```

## Selected State

Use `v-model` for two-way binding, or `default-value` for an uncontrolled initial selection. Every `ListBox.Item` renders a checkmark indicator when selected.

```vue
<template>
  <ListBox v-model="selected" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref('apple')
</script>
```

## Multiple Selection

```vue
<template>
  <ListBox v-model="selected" selection-mode="multiple">
    <ListBox.Item value="apple">Apple</ListBox.Item>
    <ListBox.Item value="banana">Banana</ListBox.Item>
    <ListBox.Item value="cherry">Cherry</ListBox.Item>
  </ListBox>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref<string[]>([])
</script>
```

`selection-mode="multiple"` and `multiple` are equivalent.

## Props

### ListBox

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `AcceptableValue \| AcceptableValue[]` | — | Selected value(s) (`v-model`) |
| `defaultValue` | `AcceptableValue \| AcceptableValue[]` | — | Uncontrolled initial value |
| `multiple` | `boolean` | `false` | Allow multiple selection |
| `selectionMode` | `'single' \| 'multiple'` | — | Selection behaviour |
| `disabled` | `boolean` | `false` | Disable the whole list |
| `highlightOnHover` | `boolean` | `true` | Highlight items on hover |
| `orientation` | `'horizontal' \| 'vertical'` | `'vertical'` | Layout direction |

### ListBox.Item

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `AcceptableValue` | — | Item value (required) |
| `disabled` | `boolean` | `false` | Disable this item |
| `variant` | `'default' \| 'danger'` | `'default'` | Visual style |

### ListBox.Section

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Section heading text |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `AcceptableValue \| AcceptableValue[]` | Fired when selection changes (`v-model`) |

## Slots

`ListBox.Item` exposes an `indicator` slot to replace the default checkmark. `ListBox.Section` exposes a `label` slot as an alternative to the `label` prop.

## Customization

Style via the emitted `data-slot` attributes (`list-box`, `list-box-item`, `list-box-section`, `list-box-item-indicator`) or override the `.list-box`, `.list-box__item`, and `.list-box-section` classes. Danger items also expose `data-danger`.
