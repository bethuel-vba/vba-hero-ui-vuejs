<script lang="ts">
export const meta = { title: 'Toggle Button', category: 'Buttons' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ToggleButton } from 'vba-heroui-vue'
const bold = ref(true)
const italic = ref(false)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <div class="flex flex-wrap items-center gap-3">
        <ToggleButton v-model:pressed="bold" variant="default">Bold</ToggleButton>
        <ToggleButton v-model:pressed="italic" variant="ghost">Italic</ToggleButton>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="flex flex-wrap items-center gap-3">
        <ToggleButton size="sm" :default-value="true">Small</ToggleButton>
        <ToggleButton size="md">Medium</ToggleButton>
        <ToggleButton size="lg">Large</ToggleButton>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">States</h3>
      <div class="flex flex-wrap items-center gap-3">
        <ToggleButton :default-value="true">Selected</ToggleButton>
        <ToggleButton disabled>Disabled</ToggleButton>
        <ToggleButton is-icon-only aria-label="Star">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9" />
          </svg>
        </ToggleButton>
      </div>
    </section>
  </div>
</template>
