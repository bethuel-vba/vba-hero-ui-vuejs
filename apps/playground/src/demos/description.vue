<script lang="ts">
export const meta = { title: 'Description', category: 'Forms' }
</script>

<script setup lang="ts">
import { TextField, Label, Description } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Standalone</h3>
      <Description>We will never share your email with anyone.</Description>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Within a field</h3>
      <TextField class="max-w-xs">
        <Label for="d-email">Email</Label>
        <TextField.Input id="d-email" type="email" placeholder="you@example.com" />
        <Description>Used for account recovery only.</Description>
      </TextField>
    </section>
  </div>
</template>
