<script lang="ts">
export const meta = { title: 'Label', category: 'Forms' }
</script>

<script setup lang="ts">
import { Label } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default</h3>
      <Label for="x">Email address</Label>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Required</h3>
      <Label is-required for="x">Password</Label>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Invalid</h3>
      <Label is-invalid for="x">Username</Label>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <Label is-disabled for="x">Locked field</Label>
    </section>
  </div>
</template>
