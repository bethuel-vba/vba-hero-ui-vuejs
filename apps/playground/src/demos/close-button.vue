<script lang="ts">
export const meta = { title: 'Close Button', category: 'Buttons' }
</script>

<script setup lang="ts">
import { CloseButton } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default</h3>
      <div class="flex flex-wrap items-center gap-3">
        <CloseButton aria-label="Dismiss" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <div class="flex flex-wrap items-center gap-3">
        <CloseButton disabled aria-label="Dismiss" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">In context</h3>
      <div class="flex items-center justify-between gap-3 rounded-xl bg-default px-4 py-3">
        <span class="text-sm">Your changes have been saved.</span>
        <CloseButton aria-label="Dismiss notification" />
      </div>
    </section>
  </div>
</template>
