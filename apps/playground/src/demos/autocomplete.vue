<script lang="ts">
export const meta = { title: 'Autocomplete', category: 'Collections' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Autocomplete } from 'vba-heroui-vue'

const value = ref('')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Basic</h3>
      <div class="w-72">
        <Autocomplete v-model="value">
          <Autocomplete.Trigger placeholder="Search a fruit" />
          <Autocomplete.Popover>
            <Autocomplete.Item value="apple">Apple</Autocomplete.Item>
            <Autocomplete.Item value="banana">Banana</Autocomplete.Item>
            <Autocomplete.Item value="cherry">Cherry</Autocomplete.Item>
            <Autocomplete.Item value="grape">Grape</Autocomplete.Item>
            <Autocomplete.Item value="orange">Orange</Autocomplete.Item>
          </Autocomplete.Popover>
        </Autocomplete>
      </div>
      <p class="mt-2 text-sm text-muted">Selected: {{ value || 'none' }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Secondary variant, full width</h3>
      <Autocomplete variant="secondary" full-width>
        <Autocomplete.Trigger placeholder="Pick a city" full-width />
        <Autocomplete.Popover>
          <Autocomplete.Item value="paris">Paris</Autocomplete.Item>
          <Autocomplete.Item value="tokyo">Tokyo</Autocomplete.Item>
          <Autocomplete.Item value="oslo">Oslo</Autocomplete.Item>
        </Autocomplete.Popover>
      </Autocomplete>
    </section>
  </div>
</template>
