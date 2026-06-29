# Disclosure Group

A set of disclosure items where one or more can be expanded at a time. Built on `reka-ui` Accordion.

## Import

```ts
import { DisclosureGroup } from 'vba-heroui-vue'
```

## Usage

Each section is a `DisclosureGroup.Item` with a unique `value`. Put the header in the `#trigger` slot and the content in the default slot.

```vue
<script setup lang="ts">
import { DisclosureGroup } from 'vba-heroui-vue'
</script>

<template>
  <DisclosureGroup default-value="shipping">
    <DisclosureGroup.Item value="shipping">
      <template #trigger>Shipping</template>
      Ships within 2-3 business days.
    </DisclosureGroup.Item>

    <DisclosureGroup.Item value="returns">
      <template #trigger>Returns</template>
      Free returns within 30 days.
    </DisclosureGroup.Item>
  </DisclosureGroup>
</template>
```

## Compound Parts

| Part | Description |
|------|-------------|
| `DisclosureGroup.Item` | A single collapsible section, identified by `value` |

Also available as the named import `DisclosureGroupItem`.

The item exposes an `#indicator` slot to replace the default chevron.

## Multiple Expanded

By default only one item is open at a time. Set `allows-multiple-expanded` to allow several. The bound value is a string in single mode and a string array in multiple mode.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DisclosureGroup } from 'vba-heroui-vue'

const open = ref<string[]>(['a'])
</script>

<template>
  <DisclosureGroup allows-multiple-expanded v-model="open">
    <DisclosureGroup.Item value="a">
      <template #trigger>Section A</template>
      Content A
    </DisclosureGroup.Item>
    <DisclosureGroup.Item value="b">
      <template #trigger>Section B</template>
      Content B
    </DisclosureGroup.Item>
  </DisclosureGroup>
</template>
```

## Controlled Value

The group emits `update:modelValue`, so bind with `v-model`. Use `default-value` for an uncontrolled initial state.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `allowsMultipleExpanded` | `boolean` | `false` | Allow multiple open items at once |
| `modelValue` | `string \| string[]` | — | Controlled expanded value(s) (use with `v-model`) |
| `defaultValue` | `string \| string[]` | — | Initial expanded value(s) when uncontrolled |
| `collapsible` | `boolean` | `true` | Allow collapsing the open item (single mode) |
| `disabled` | `boolean` | — | Disable all items |
| `class` | `string` | — | Extra class on the root |

### `DisclosureGroup.Item` Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | Unique identifier for the item (required) |
| `disabled` | `boolean` | — | Disable this item |
| `class` | `string` | — | Extra class on the item |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string \| string[] \| undefined` | Fired when the expanded value(s) change |

## Slots

| Slot | Owner | Description |
|------|-------|-------------|
| default | `DisclosureGroup` | The items |
| `trigger` | `DisclosureGroup.Item` | Item header label |
| `indicator` | `DisclosureGroup.Item` | Replace the default chevron |
| default | `DisclosureGroup.Item` | Item content |

## Customization

Items carry `data-slot` attributes (`disclosure-group`, `disclosure`, `disclosure-trigger`, `disclosure-content`, `disclosure-indicator`) and `.disclosure*` / `.disclosure-group` classes for styling. For a single standalone section, use [Disclosure](./disclosure).
