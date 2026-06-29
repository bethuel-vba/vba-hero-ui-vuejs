# Alert

A contextual message banner for feedback, with optional icon and action slots.

## Import

```ts
import { Alert } from 'vba-heroui-vue'
```

`Alert.Title` and `Alert.Description` are attached as compound parts (also exported individually as `AlertTitle` and `AlertDescription`).

## Usage

```vue
<template>
  <Alert>
    <Alert.Title>Heads up!</Alert.Title>
    <Alert.Description>Your changes have been saved.</Alert.Description>
  </Alert>
</template>
```

## Colors

```vue
<template>
  <Alert color="default">Default message</Alert>
  <Alert color="accent">Accent message</Alert>
  <Alert color="success">Operation succeeded</Alert>
  <Alert color="warning">Please review this</Alert>
  <Alert color="danger">Something went wrong</Alert>
</template>
```

## With Icon and Action

The `icon` and `action` named slots render on either side of the content.

```vue
<template>
  <Alert color="success">
    <template #icon>
      <svg>...</svg>
    </template>
    <Alert.Title>Upload complete</Alert.Title>
    <Alert.Description>3 files were added to your library.</Alert.Description>
    <template #action>
      <button @click="dismiss">Dismiss</button>
    </template>
  </Alert>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `color` | `'default' \| 'accent' \| 'success' \| 'warning' \| 'danger'` | `'default'` | Contextual color |
| `class` | `string` | — | Additional CSS classes |

The component renders with `role="alert"`.

## Slots

| Slot | Description |
|------|-------------|
| `default` | Main content (use `Alert.Title` / `Alert.Description`) |
| `icon` | Leading icon area |
| `action` | Trailing action area |

## Customization

`Alert.Title` and `Alert.Description` are lightweight wrappers around `<p>` that apply the `alert__title` and `alert__description` classes. You can pass any attributes through to them.
