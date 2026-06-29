<script lang="ts">
export const meta = { title: 'Breadcrumbs', category: 'Navigation' }
</script>

<script setup lang="ts">
import { Breadcrumbs } from 'vba-heroui-vue'

const items = [
  { label: 'Home', href: '#' },
  { label: 'Components', href: '#' },
  { label: 'Navigation', href: '#' },
  { label: 'Breadcrumbs', current: true },
]

const shortItems = [
  { label: 'Docs', href: '#' },
  { label: 'Getting Started', current: true },
]
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default</h3>
      <Breadcrumbs :items="items" />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Custom separator</h3>
      <Breadcrumbs :items="items" separator="›" />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Two levels</h3>
      <Breadcrumbs :items="shortItems" />
    </section>
  </div>
</template>
