<script lang="ts">
export const meta = { title: 'Input', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Input } from 'vba-heroui-vue'
const name = ref('')
const email = ref('jane@example.com')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <div class="flex flex-wrap items-center gap-3">
        <Input v-model="name" variant="primary" placeholder="Primary" />
        <Input variant="secondary" placeholder="Secondary" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">States</h3>
      <div class="flex flex-wrap items-center gap-3">
        <Input v-model="email" placeholder="Filled" />
        <Input placeholder="Invalid" :invalid="true" />
        <Input placeholder="Disabled" disabled />
        <Input placeholder="Readonly" model-value="Read only" readonly />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Full width</h3>
      <Input full-width placeholder="Full width input" />
    </section>
  </div>
</template>
