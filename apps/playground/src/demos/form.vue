<script lang="ts">
export const meta = { title: 'Form', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Form, TextField, Label, Description, Button } from 'vba-heroui-vue'
const name = ref('')
const email = ref('')
const submitted = ref('')

function onSubmit(e: Event) {
  e.preventDefault()
  submitted.value = `${name.value} <${email.value}>`
}
function onReset() {
  name.value = ''
  email.value = ''
  submitted.value = ''
}
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Basic form</h3>
      <Form class="max-w-sm space-y-4" @submit="onSubmit" @reset="onReset">
        <TextField full-width>
          <Label for="form-name">Name</Label>
          <TextField.Input id="form-name" v-model="name" placeholder="Jane Doe" />
        </TextField>
        <TextField full-width>
          <Label for="form-email">Email</Label>
          <TextField.Input id="form-email" v-model="email" type="email" placeholder="you@example.com" />
          <Description>We will only email you about your account.</Description>
        </TextField>
        <div class="flex gap-2">
          <Button type="submit" variant="primary">Submit</Button>
          <Button type="reset" variant="outline">Reset</Button>
        </div>
      </Form>
      <p v-if="submitted" class="mt-3 text-xs text-muted">Submitted: {{ submitted }}</p>
    </section>
  </div>
</template>
