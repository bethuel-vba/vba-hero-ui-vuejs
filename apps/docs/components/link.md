# Link

An anchor component for navigation, with optional external-link handling.

## Import

```ts
import { Link } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Link href="/dashboard">Go to Dashboard</Link>
</template>
```

## External Links

When `external` is set, the link opens in a new tab (`target="_blank"`) and
`rel` is automatically set to `noopener noreferrer`.

```vue
<template>
  <Link href="https://heroui.com" external>HeroUI Website</Link>
</template>
```

## Disabled

A disabled link drops its `href` and is marked with `aria-disabled`.

```vue
<template>
  <Link href="/settings" disabled>Settings</Link>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `href` | `string` | — | Destination URL (omitted when `disabled`) |
| `target` | `string` | — | Anchor target (overridden to `_blank` when `external`) |
| `rel` | `string` | — | Anchor rel (forced to `noopener noreferrer` when `external`) |
| `external` | `boolean` | `false` | Open in new tab with safe `rel` |
| `disabled` | `boolean` | `false` | Disable the link and set `aria-disabled` |
| `class` | `string` | — | Extra classes merged with `link` |

Any additional attributes are forwarded to the underlying `<a>` element.
