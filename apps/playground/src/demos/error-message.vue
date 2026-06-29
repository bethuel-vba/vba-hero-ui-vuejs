<script lang="ts">
export const meta = { title: 'Error Message', category: 'Forms' }
</script>

<script setup lang="ts">
import { TextField, Label, ErrorMessage } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Standalone</h3>
      <ErrorMessage>This field is required.</ErrorMessage>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Within an invalid field</h3>
      <TextField class="max-w-xs" invalid>
        <Label for="em-pw" is-invalid>Password</Label>
        <TextField.Input id="em-pw" type="password" invalid placeholder="••••••" />
        <ErrorMessage>Password must be at least 8 characters.</ErrorMessage>
      </TextField>
    </section>
  </div>
</template>
