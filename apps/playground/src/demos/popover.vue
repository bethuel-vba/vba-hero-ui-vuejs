<script lang="ts">
export const meta = { title: 'Popover', category: 'Overlays' }
</script>

<script setup lang="ts">
import { Popover, Button } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Basic</h3>
      <Popover trigger-class="button button--outline button--md">
        <template #trigger>Open popover</template>
        <div class="space-y-1">
          <p class="text-sm font-medium text-foreground">Dimensions</p>
          <p class="text-xs text-muted">Set the dimensions for the layer.</p>
        </div>
      </Popover>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With arrow</h3>
      <Popover trigger-class="button button--primary button--md" :show-arrow="true" side="bottom">
        <template #trigger>Show details</template>
        <p class="text-sm text-foreground">Popover content with an arrow indicator.</p>
      </Popover>
    </section>
  </div>
</template>
