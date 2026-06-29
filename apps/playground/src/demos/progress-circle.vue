<script lang="ts">
export const meta = { title: 'Progress Circle', category: 'Feedback' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ProgressCircle } from 'vba-heroui-vue'

const value = ref(65)
const sizes = ['sm', 'md', 'lg'] as const
const colors = ['default', 'accent', 'success', 'warning', 'danger'] as const
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With value</h3>
      <div class="flex items-center gap-4">
        <ProgressCircle :value="value" size="lg" show-value />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="flex flex-wrap items-center gap-4">
        <ProgressCircle v-for="s in sizes" :key="s" :value="value" :size="s" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Colors</h3>
      <div class="flex flex-wrap items-center gap-4">
        <ProgressCircle v-for="c in colors" :key="c" :value="value" :color="c" />
      </div>
    </section>
  </div>
</template>
