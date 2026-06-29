<script lang="ts">
export const meta = { title: 'Select', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Select } from 'vba-heroui-vue'

const fruit = ref('apple')

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'grape', label: 'Grape', disabled: true },
  { value: 'orange', label: 'Orange' },
]
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Basic</h3>
      <Select v-model="fruit" :options="options" placeholder="Select a fruit" />
      <p class="mt-3 text-sm text-muted">Selected: {{ fruit }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">States</h3>
      <div class="flex flex-wrap items-center gap-4">
        <Select :options="options" placeholder="Default" />
        <Select :options="options" placeholder="Disabled" disabled />
        <Select :options="options" placeholder="Full width" full-width class="w-72" />
      </div>
    </section>
  </div>
</template>
