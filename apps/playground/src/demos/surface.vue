<script lang="ts">
export const meta = { title: 'Surface', category: 'Layout' }
</script>

<script setup lang="ts">
import { Surface } from 'vba-heroui-vue'

type Variant = 'default' | 'secondary' | 'tertiary' | 'transparent'
const variants: Variant[] = ['default', 'secondary', 'tertiary', 'transparent']
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <div class="grid gap-4 sm:grid-cols-2">
        <Surface v-for="v in variants" :key="v" :variant="v" class="rounded-xl p-6">
          <p class="text-sm font-medium">{{ v }}</p>
          <p class="text-xs opacity-70">A {{ v }} surface panel.</p>
        </Surface>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Nested</h3>
      <Surface variant="default" class="rounded-xl p-6">
        <p class="mb-3 text-sm font-medium">Default surface</p>
        <Surface variant="secondary" class="rounded-lg p-4">
          <p class="text-sm">Secondary surface nested inside</p>
        </Surface>
      </Surface>
    </section>
  </div>
</template>
