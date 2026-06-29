<script lang="ts">
export const meta = { title: 'Button', category: 'Buttons' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button } from 'vba-heroui-vue'
const loading = ref(false)
function simulate() {
  loading.value = true
  setTimeout(() => (loading.value = false), 1500)
}
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <div class="flex flex-wrap gap-2">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="tertiary">Tertiary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="danger-soft">Danger Soft</Button>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="flex flex-wrap items-center gap-2">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">States</h3>
      <div class="flex flex-wrap gap-2">
        <Button :loading="loading" @click="simulate">{{ loading ? 'Saving…' : 'Click to load' }}</Button>
        <Button disabled>Disabled</Button>
        <Button full-width>Full width</Button>
      </div>
    </section>
  </div>
</template>
