<script lang="ts">
export const meta = { title: 'Chip', category: 'Data Display' }
</script>

<script setup lang="ts">
import { Chip } from 'vba-heroui-vue'

const variants: Array<'primary' | 'secondary' | 'tertiary' | 'soft'> = [
  'primary',
  'secondary',
  'tertiary',
  'soft',
]
const colors: Array<'default' | 'accent' | 'success' | 'warning' | 'danger'> = [
  'default',
  'accent',
  'success',
  'warning',
  'danger',
]
const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg']
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants &amp; colors</h3>
      <div class="space-y-3">
        <div v-for="variant in variants" :key="variant" class="flex flex-wrap items-center gap-2">
          <Chip v-for="color in colors" :key="color" :variant="variant" :color="color">
            {{ color }}
          </Chip>
        </div>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="flex flex-wrap items-center gap-2">
        <Chip v-for="size in sizes" :key="size" :size="size" variant="primary" color="accent">
          {{ size }}
        </Chip>
      </div>
    </section>
  </div>
</template>
