<script lang="ts">
export const meta = { title: 'Text Field', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { TextField, Label, Description, FieldError } from 'vba-heroui-vue'
const name = ref('')
const email = ref('')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default</h3>
      <TextField class="max-w-xs">
        <Label for="tf-name">Name</Label>
        <TextField.Input id="tf-name" v-model="name" placeholder="Jane Doe" />
        <Description>Enter your full name.</Description>
      </TextField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Full width</h3>
      <TextField full-width>
        <Label for="tf-email">Email</Label>
        <TextField.Input id="tf-email" v-model="email" type="email" placeholder="you@example.com" />
      </TextField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Invalid</h3>
      <TextField class="max-w-xs" invalid>
        <Label for="tf-err" is-invalid>Username</Label>
        <TextField.Input id="tf-err" invalid placeholder="taken" />
        <FieldError>This username is already taken.</FieldError>
      </TextField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <TextField class="max-w-xs" disabled>
        <Label for="tf-dis" is-disabled>Locked</Label>
        <TextField.Input id="tf-dis" disabled placeholder="Cannot edit" />
      </TextField>
    </section>
  </div>
</template>
