<script lang="ts">
export const meta = { title: 'Field Error', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { TextField, Label, FieldError } from 'vba-heroui-vue'
const value = ref('')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Standalone</h3>
      <FieldError>Please enter a valid value.</FieldError>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Within a field</h3>
      <TextField class="max-w-xs" invalid>
        <Label for="fe-name" is-invalid>Display name</Label>
        <TextField.Input id="fe-name" v-model="value" invalid placeholder="Required" />
        <FieldError>Display name cannot be empty.</FieldError>
      </TextField>
    </section>
  </div>
</template>
