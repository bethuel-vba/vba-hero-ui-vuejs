# Accordion

A vertically stacked set of expandable panels.

## Import

```ts
import { Accordion } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Accordion type="single" default-value="item-1">
    <Accordion.Item value="item-1">
      <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
      <Accordion.Panel>Yes. It follows the WAI-ARIA pattern.</Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item value="item-2">
      <Accordion.Trigger>Is it styled?</Accordion.Trigger>
      <Accordion.Panel>Yes, with sensible defaults.</Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</template>
```

## Compound Parts

| Component | Description |
|-----------|-------------|
| `Accordion` | Root container, owns the open state |
| `Accordion.Item` | A single panel (requires `value`) |
| `Accordion.Trigger` | The clickable header; includes a built-in chevron indicator |
| `Accordion.Panel` | The collapsible content |

## Single vs Multiple

With `type="single"` only one item can be open at a time; `type="multiple"` allows several. The `modelValue` is a `string` for single mode and a `string[]` for multiple mode.

```vue
<template>
  <Accordion type="multiple" :default-value="['item-1', 'item-2']">
    <Accordion.Item value="item-1">
      <Accordion.Trigger>First</Accordion.Trigger>
      <Accordion.Panel>One</Accordion.Panel>
    </Accordion.Item>
    <Accordion.Item value="item-2">
      <Accordion.Trigger>Second</Accordion.Trigger>
      <Accordion.Panel>Two</Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</template>
```

`collapsible` (default `true`) lets a single-mode accordion close its open item.

## Controlled State

`Accordion` emits `update:modelValue`, so you can control the open item(s) with `v-model`:

```vue
<script setup>
import { ref } from 'vue'
const open = ref('item-1')
</script>

<template>
  <Accordion type="single" v-model="open">
    <Accordion.Item value="item-1">
      <Accordion.Trigger>First</Accordion.Trigger>
      <Accordion.Panel>One</Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</template>
```

## Props

### `Accordion`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'single' \| 'multiple'` | `'single'` | Whether one or many items can be open |
| `collapsible` | `boolean` | `true` | Allow closing the open item in single mode |
| `modelValue` | `string \| string[]` | — | Open value(s) (use with `v-model`) |
| `defaultValue` | `string \| string[]` | — | Initial open value(s) when uncontrolled |
| `class` | `string` | — | Extra class on the root |

### `Accordion.Item`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | Unique item identifier (required) |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string \| string[]` | Fired when the open item(s) change |
