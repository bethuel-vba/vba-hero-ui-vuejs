<script lang="ts">
export const meta = { title: 'Meter', category: 'Feedback' }
</script>

<script setup lang="ts">
import { Meter } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With label</h3>
      <Meter class="w-64" label="Storage space" :value="60" />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Colors</h3>
      <div class="flex max-w-md flex-col gap-4">
        <Meter label="Accent" :value="40" color="accent" />
        <Meter label="Success" :value="80" color="success" />
        <Meter label="Warning" :value="60" color="warning" />
        <Meter label="Danger" :value="95" color="danger" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="flex max-w-md flex-col gap-4">
        <Meter label="Small" :value="50" size="sm" />
        <Meter label="Medium" :value="50" size="md" />
        <Meter label="Large" :value="50" size="lg" />
      </div>
    </section>
  </div>
</template>
