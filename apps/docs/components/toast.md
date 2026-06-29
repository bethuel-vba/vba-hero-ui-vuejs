# Toast

Brief, non-blocking notifications. Render a single `<Toaster />` viewport, then
fire toasts imperatively from anywhere with the `toast` API.

## Import

```ts
import { Toaster, toast, useToast } from 'vba-heroui-vue'
```

## Setup

Mount `<Toaster />` once near the root of your app (for example in `App.vue`).
It hosts the toast region and renders every toast you create.

```vue
<script setup lang="ts">
import { Toaster } from 'vba-heroui-vue'
</script>

<template>
  <RouterView />
  <Toaster />
</template>
```

## Usage

Call `toast()` from any component, composable, or event handler:

```vue
<script setup lang="ts">
import { Button, toast } from 'vba-heroui-vue'

function save() {
  toast.success('Changes saved')
}
</script>

<template>
  <Button @click="save">Save</Button>
</template>
```

### Status helpers

```ts
toast('Plain message')                  // default status
toast.success('Saved successfully')
toast.warning('Storage almost full')
toast.danger('Something went wrong')
toast.info('A new version is available') // accent status
```

### Title + description and options

```ts
toast('Upload complete', {
  description: 'report.pdf is ready to share.',
  status: 'success',
  timeout: 6000, // ms; pass 0 to disable auto-dismiss
})
```

### Dismissing programmatically

```ts
const id = toast('Processing…', { timeout: 0 })
// later
toast.close(id)   // dismiss one toast
toast.clear()     // dismiss all toasts
```

### Reading toasts in a component

`useToast()` returns the reactive list plus the same helpers:

```ts
import { useToast } from 'vba-heroui-vue'

const { toasts, toast, close, clear } = useToast()
```

## `toast` API

| Member | Signature | Description |
|--------|-----------|-------------|
| `toast` | `(message: string, options?: ToastOptions) => string` | Show a toast, returns its id |
| `toast.success` | `(message, options?) => string` | Success status shorthand |
| `toast.warning` | `(message, options?) => string` | Warning status shorthand |
| `toast.danger` | `(message, options?) => string` | Danger status shorthand |
| `toast.info` | `(message, options?) => string` | Accent status shorthand |
| `toast.close` | `(id: string) => void` | Dismiss a single toast |
| `toast.clear` | `() => void` | Dismiss all toasts |

### `ToastOptions`

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `title` | `string` | — | Toast title (the message argument fills this) |
| `description` | `string` | — | Secondary line |
| `status` | `'default' \| 'success' \| 'warning' \| 'danger' \| 'accent'` | `'default'` | Visual status |
| `timeout` | `number` | `4000` | Auto-dismiss delay in ms; `0` disables |

## Toaster Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `duration` | `number` | `4000` | Default visible duration passed to the provider |
| `swipeDirection` | `'right' \| 'left' \| 'up' \| 'down'` | `'right'` | Swipe-to-dismiss direction |

## Compound parts

For fully custom toasts the `Toast` compound component re-exports the underlying
primitives: `Toast.Provider`, `Toast.Viewport`, `Toast.Icon`, `Toast.Content`,
`Toast.Title`, `Toast.Description`, `Toast.Action`, and `Toast.Close`.

## Customization

Toasts use BEM classes (`toast`, `toast--success`, `toast__title`,
`toast__description`, `toast__viewport`, `toast__close`). Override these in your
theme, or set status modifiers via the `status` option.
