<script lang="ts">
export const meta = { title: 'Toggle Button Group', category: 'Buttons' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ToggleButtonGroup, ToggleButtonGroupItem } from 'vba-heroui-vue'
const align = ref('left')
const formats = ref<string[]>(['bold'])
const view = ref('grid')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Single selection</h3>
      <ToggleButtonGroup v-model="align" type="single">
        <ToggleButtonGroupItem value="left">Left</ToggleButtonGroupItem>
        <ToggleButtonGroupItem value="center">Center</ToggleButtonGroupItem>
        <ToggleButtonGroupItem value="right">Right</ToggleButtonGroupItem>
      </ToggleButtonGroup>
      <p class="mt-2 text-sm text-muted">Selected: {{ align }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Multiple selection</h3>
      <ToggleButtonGroup v-model="formats" type="multiple">
        <ToggleButtonGroupItem value="bold">Bold</ToggleButtonGroupItem>
        <ToggleButtonGroupItem value="italic">Italic</ToggleButtonGroupItem>
        <ToggleButtonGroupItem value="underline">Underline</ToggleButtonGroupItem>
      </ToggleButtonGroup>
      <p class="mt-2 text-sm text-muted">Selected: {{ formats.join(', ') || 'none' }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Vertical</h3>
      <ToggleButtonGroup v-model="view" type="single" orientation="vertical">
        <ToggleButtonGroupItem value="grid">Grid</ToggleButtonGroupItem>
        <ToggleButtonGroupItem value="list">List</ToggleButtonGroupItem>
      </ToggleButtonGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Detached</h3>
      <ToggleButtonGroup type="single" is-detached :default-value="'day'">
        <ToggleButtonGroupItem value="day">Day</ToggleButtonGroupItem>
        <ToggleButtonGroupItem value="week">Week</ToggleButtonGroupItem>
        <ToggleButtonGroupItem value="month">Month</ToggleButtonGroupItem>
      </ToggleButtonGroup>
    </section>
  </div>
</template>
