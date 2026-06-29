# Fieldset

Groups related form fields under a shared legend, with helpers for layout and actions.

## Import

```ts
import { Fieldset } from 'vba-heroui-vue'
```

`Fieldset` is a compound component. Use its parts via dot notation: `Fieldset.Legend`, `Fieldset.Group`, `Fieldset.Actions`.

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Fieldset, TextField, Button } from 'vba-heroui-vue'

const first = ref('')
const last = ref('')
</script>

<template>
  <Fieldset>
    <Fieldset.Legend>Your name</Fieldset.Legend>

    <Fieldset.Group>
      <TextField>
        <TextField.Label for="first">First name</TextField.Label>
        <TextField.Input id="first" v-model="first" />
      </TextField>

      <TextField>
        <TextField.Label for="last">Last name</TextField.Label>
        <TextField.Input id="last" v-model="last" />
      </TextField>
    </Fieldset.Group>

    <Fieldset.Actions>
      <Button type="submit">Save</Button>
    </Fieldset.Actions>
  </Fieldset>
</template>
```

## Disabled

Disabling the fieldset disables all nested form controls (native `<fieldset disabled>` behaviour).

```vue
<template>
  <Fieldset disabled>
    <Fieldset.Legend>Billing</Fieldset.Legend>
    <Fieldset.Group>
      <!-- fields here are disabled -->
    </Fieldset.Group>
  </Fieldset>
</template>
```

## Props

### Fieldset (Root)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `disabled` | `boolean` | `false` | Disable the fieldset and all nested controls |
| `class` | `string` | – | Additional classes |

### Fieldset.Legend / Fieldset.Group / Fieldset.Actions

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | – | Additional classes |

- `Fieldset.Legend` renders a `<legend>`.
- `Fieldset.Group` renders a `<div>` for laying out fields.
- `Fieldset.Actions` renders a `<div>` for form actions such as buttons.
