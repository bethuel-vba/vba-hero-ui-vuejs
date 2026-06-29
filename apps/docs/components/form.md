# Form

A thin `<form>` wrapper that emits typed `submit` and `reset` events.

## Import

```ts
import { Form } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Form, Fieldset, TextField, Button } from 'vba-heroui-vue'

const name = ref('')

function onSubmit(event: Event) {
  event.preventDefault()
  // handle submission
}
</script>

<template>
  <Form @submit="onSubmit" @reset="name = ''">
    <Fieldset>
      <Fieldset.Legend>Profile</Fieldset.Legend>
      <Fieldset.Group>
        <TextField>
          <TextField.Label for="name">Name</TextField.Label>
          <TextField.Input id="name" v-model="name" name="name" />
        </TextField>
      </Fieldset.Group>
      <Fieldset.Actions>
        <Button type="reset" variant="ghost">Reset</Button>
        <Button type="submit">Submit</Button>
      </Fieldset.Actions>
    </Fieldset>
  </Form>
</template>
```

Call `event.preventDefault()` in your `submit` handler to keep the page from reloading.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | – | Additional classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `submit` | `Event` | Fired when the form is submitted |
| `reset` | `Event` | Fired when the form is reset |
