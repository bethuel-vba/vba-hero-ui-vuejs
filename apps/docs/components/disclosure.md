# Disclosure

A single collapsible section that shows or hides its content. Built on `reka-ui` Collapsible.

## Import

```ts
import { Disclosure } from 'vba-heroui-vue'
```

## Usage

Compose the trigger and content with the compound parts.

```vue
<script setup lang="ts">
import { Disclosure } from 'vba-heroui-vue'
</script>

<template>
  <Disclosure>
    <Disclosure.Trigger>Show details</Disclosure.Trigger>
    <Disclosure.Content>
      Hidden content revealed when expanded.
    </Disclosure.Content>
  </Disclosure>
</template>
```

## Compound Parts

| Part | Description |
|------|-------------|
| `Disclosure.Trigger` | Toggles the disclosure; renders a default chevron indicator |
| `Disclosure.Content` | Collapsible region (wraps children in a body element) |
| `Disclosure.Body` | Standalone padded body wrapper |

These are also available as named imports: `DisclosureTrigger`, `DisclosureContent`, `DisclosureBody`.

The trigger exposes an `#indicator` slot to replace the default chevron.

```vue
<template>
  <Disclosure>
    <Disclosure.Trigger>
      More options
      <template #indicator>
        <span>+</span>
      </template>
    </Disclosure.Trigger>
    <Disclosure.Content>Content</Disclosure.Content>
  </Disclosure>
</template>
```

## Controlled Open State

The disclosure emits `update:open`, so bind with `v-model:open`. Use `default-open` for an uncontrolled initial state.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Disclosure } from 'vba-heroui-vue'

const open = ref(false)
</script>

<template>
  <Disclosure v-model:open="open">
    <Disclosure.Trigger>Toggle</Disclosure.Trigger>
    <Disclosure.Content>Open is {{ open }}.</Disclosure.Content>
  </Disclosure>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | — | Controlled open state (use with `v-model:open`) |
| `defaultOpen` | `boolean` | — | Initial open state when uncontrolled |
| `disabled` | `boolean` | — | Disable toggling |
| `unmountOnHide` | `boolean` | — | Remove content from the DOM while collapsed |
| `class` | `string` | — | Extra class on the root |

`Disclosure.Trigger` and `Disclosure.Content` each accept an optional `class` prop; additional attributes are forwarded.

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:open` | `boolean` | Fired when the open state changes |

## Slots

| Slot | Owner | Description |
|------|-------|-------------|
| default | `Disclosure` | Trigger and content |
| default | `Disclosure.Trigger` | Trigger label |
| `indicator` | `Disclosure.Trigger` | Replace the default chevron |
| default | `Disclosure.Content` | Collapsible content |

## Customization

Parts carry `data-slot` attributes (`disclosure`, `disclosure-trigger`, `disclosure-content`, `disclosure-indicator`) and `.disclosure*` classes for styling. For multiple linked sections, use [Disclosure Group](./disclosure-group).
