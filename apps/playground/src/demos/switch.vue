<script lang="ts">
export const meta = { title: 'Switch', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Switch } from 'vba-heroui-vue'

const on = ref(true)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">States</h3>
      <div class="flex flex-wrap items-center gap-6">
        <Switch v-model="on">Notifications</Switch>
        <Switch :model-value="false">Off</Switch>
        <Switch :model-value="true" disabled>Disabled on</Switch>
        <Switch :model-value="false" disabled>Disabled off</Switch>
      </div>
      <p class="mt-3 text-sm text-muted">Model: {{ on }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Colors</h3>
      <div class="flex flex-wrap items-center gap-6">
        <Switch :model-value="true" color="accent">Accent</Switch>
        <Switch :model-value="true" color="success">Success</Switch>
        <Switch :model-value="true" color="warning">Warning</Switch>
        <Switch :model-value="true" color="danger">Danger</Switch>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="flex flex-wrap items-center gap-6">
        <Switch :model-value="true" size="sm">Small</Switch>
        <Switch :model-value="true" size="md">Medium</Switch>
        <Switch :model-value="true" size="lg">Large</Switch>
      </div>
    </section>
  </div>
</template>
