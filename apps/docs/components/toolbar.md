# Toolbar

A container for grouping a set of controls such as buttons, links, and toggle groups. Built on Reka UI's `Toolbar`.

## Import

```ts
import { Toolbar } from 'vba-heroui-vue'
```

Compound parts:

- `Toolbar` — the root container
- `Toolbar.Button` — a toolbar button
- `Toolbar.Link` — a toolbar link
- `Toolbar.Separator` — a divider between groups
- `Toolbar.ToggleGroup` — a group of toggle items
- `Toolbar.ToggleItem` — a single toggle item inside a toggle group

## Usage

```vue
<script setup lang="ts">
import { Toolbar } from 'vba-heroui-vue'
</script>

<template>
  <Toolbar aria-label="Formatting options">
    <Toolbar.Button>Undo</Toolbar.Button>
    <Toolbar.Button>Redo</Toolbar.Button>
    <Toolbar.Separator />
    <Toolbar.Link href="/help">Help</Toolbar.Link>
  </Toolbar>
</template>
```

## Toggle Group

```vue
<template>
  <Toolbar aria-label="Text formatting">
    <Toolbar.ToggleGroup type="multiple">
      <Toolbar.ToggleItem value="bold">B</Toolbar.ToggleItem>
      <Toolbar.ToggleItem value="italic">I</Toolbar.ToggleItem>
      <Toolbar.ToggleItem value="underline">U</Toolbar.ToggleItem>
    </Toolbar.ToggleGroup>
  </Toolbar>
</template>
```

## Orientation

```vue
<template>
  <Toolbar orientation="vertical">
    <Toolbar.Button>Move Up</Toolbar.Button>
    <Toolbar.Button>Move Down</Toolbar.Button>
  </Toolbar>
</template>
```

## Attached

Use `isAttached` to render the controls as a single connected surface.

```vue
<template>
  <Toolbar is-attached>
    <Toolbar.Button>Align Left</Toolbar.Button>
    <Toolbar.Button>Align Center</Toolbar.Button>
    <Toolbar.Button>Align Right</Toolbar.Button>
  </Toolbar>
</template>
```

## Props

### Toolbar

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout direction |
| `isAttached` | `boolean` | — | Render controls as a connected surface |
| `class` | `string` | — | Additional CSS classes |

### Toolbar.ToggleGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'single' \| 'multiple'` | `'single'` | Selection mode |
| `class` | `string` | — | Additional CSS classes |

### Toolbar.ToggleItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | Required value identifying the item |
| `class` | `string` | — | Additional CSS classes |

> `Toolbar.Button`, `Toolbar.Link`, and `Toolbar.Separator` each accept a `class` prop and forward all other attributes (e.g. `href`, `disabled`, `@click`) to the underlying element.

## Customization

```css
.toolbar {
  --radius: 0.5rem;
  --surface: oklch(0.98 0 0);
}
```
