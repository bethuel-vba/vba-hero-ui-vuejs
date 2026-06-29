<script lang="ts">
export const meta = { title: 'Spinner', category: 'Feedback' }
</script>

<script setup lang="ts">
import { Spinner } from 'vba-heroui-vue'

const sizes = ['sm', 'md', 'lg', 'xl'] as const
const colors = ['current', 'accent', 'danger', 'success', 'warning'] as const
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="flex flex-wrap items-center gap-4">
        <Spinner v-for="s in sizes" :key="s" :size="s" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Colors</h3>
      <div class="flex flex-wrap items-center gap-4">
        <Spinner v-for="c in colors" :key="c" :color="c" />
      </div>
    </section>
  </div>
</template>
