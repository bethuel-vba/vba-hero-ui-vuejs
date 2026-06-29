# Tabs

An accessible tabbed interface for switching between panels of content.

## Import

```ts
import { Tabs } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Tabs default-value="account">
    <Tabs.List>
      <Tabs.Tab value="account">Account</Tabs.Tab>
      <Tabs.Tab value="password">Password</Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="account">
      <p>Account settings</p>
    </Tabs.Panel>
    <Tabs.Panel value="password">
      <p>Password settings</p>
    </Tabs.Panel>
  </Tabs>
</template>
```

## Compound Parts

| Component | Description |
|-----------|-------------|
| `Tabs` | Root container, owns the active value |
| `Tabs.List` | Wrapper for the tab triggers |
| `Tabs.Tab` | A single tab trigger (requires `value`) |
| `Tabs.Panel` | Content shown for a matching `value` |

`Tabs.Tab` and `Tabs.Panel` are matched by their `value` prop.

## Controlled State

`Tabs` emits `update:modelValue`, so you can drive the active tab with `v-model`:

```vue
<script setup>
import { ref } from 'vue'
const active = ref('account')
</script>

<template>
  <Tabs v-model="active">
    <Tabs.List>
      <Tabs.Tab value="account">Account</Tabs.Tab>
      <Tabs.Tab value="password">Password</Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel value="account">Account</Tabs.Panel>
    <Tabs.Panel value="password">Password</Tabs.Panel>
  </Tabs>
</template>
```

Use `default-value` instead for uncontrolled usage.

## Sizes

```vue
<template>
  <Tabs size="sm" default-value="a"> ... </Tabs>
  <Tabs size="md" default-value="a"> ... </Tabs>
  <Tabs size="lg" default-value="a"> ... </Tabs>
</template>
```

## Props

### `Tabs`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | — | Active tab value (use with `v-model`) |
| `defaultValue` | `string` | — | Initial value when uncontrolled |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tab size |
| `class` | `string` | — | Extra class on the root |

### `Tabs.Tab`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | Identifier matching a `Tabs.Panel` (required) |

### `Tabs.Panel`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | Identifier matching a `Tabs.Tab` (required) |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired when the active tab changes |
