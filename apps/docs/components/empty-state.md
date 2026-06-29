# Empty State

A simple container for communicating that there is no content to display.

## Import

```ts
import { EmptyState } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <EmptyState>No results found</EmptyState>
</template>
```

When no slot content is provided, it falls back to `No results found`.

## Custom content

The default slot accepts any markup, so you can compose an icon, message, and
call to action:

```vue
<script setup lang="ts">
import { Button, EmptyState } from 'vba-heroui-vue'
</script>

<template>
  <EmptyState>
    <InboxIcon class="size-10 text-muted" />
    <p>You have no messages yet.</p>
    <Button>Compose</Button>
  </EmptyState>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | — | Additional classes merged onto the container |

## Customization

The root renders with the `empty-state` class and `data-slot="empty-state"`.
Override `empty-state` in your theme or pass a `class`.
