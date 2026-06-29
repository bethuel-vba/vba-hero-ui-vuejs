# Typography

Renders text with a consistent type scale, mapping each variant to an appropriate HTML tag.

## Import

```ts
import { Typography } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Typography variant="h1">Page title</Typography>
  <Typography>Body copy goes here.</Typography>
</template>
```

## Variants

Headings (`h1`–`h6`) render as their matching heading tag; `body`, `body-sm`, `lead`, and `muted` render as `<p>`.

```vue
<template>
  <Typography variant="h1">Heading 1</Typography>
  <Typography variant="h2">Heading 2</Typography>
  <Typography variant="h3">Heading 3</Typography>
  <Typography variant="lead">A larger lead paragraph.</Typography>
  <Typography variant="body">Default body text.</Typography>
  <Typography variant="body-sm">Smaller body text.</Typography>
  <Typography variant="muted">Muted helper text.</Typography>
</template>
```

## Custom Tag

Override the rendered element with `as` while keeping the variant styles.

```vue
<template>
  <Typography as="span" variant="h4">Inline heading style</Typography>
</template>
```

## Prose

Enable `prose` for rich long-form content styling (lists, links, spacing).

```vue
<template>
  <Typography prose>
    <p>Long-form article content...</p>
  </Typography>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'body' \| 'body-sm' \| 'lead' \| 'muted'` | `'body'` | Type scale; also determines the default tag |
| `as` | `string` | (mapped from `variant`) | Override the rendered HTML element |
| `prose` | `boolean` | `false` | Apply long-form prose styling |
| `class` | `string` | — | Additional CSS classes |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Text content |
