<script lang="ts">
export const meta = { title: 'Progress Bar', category: 'Feedback' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ProgressBar } from 'vba-heroui-vue'

const value = ref(60)
const colors = ['default', 'accent', 'success', 'warning', 'danger'] as const
const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With label &amp; value</h3>
      <div style="max-width: 360px">
        <ProgressBar :value="value" label="Uploading" show-value />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Colors</h3>
      <div class="flex flex-col gap-3" style="max-width: 360px">
        <ProgressBar v-for="c in colors" :key="c" :value="value" :color="c" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="flex flex-col gap-3" style="max-width: 360px">
        <ProgressBar v-for="s in sizes" :key="s" :value="45" :size="s" />
      </div>
    </section>
  </div>
</template>
