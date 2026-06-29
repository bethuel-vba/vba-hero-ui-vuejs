<script lang="ts">
export const meta = { title: 'Badge', category: 'Data Display' }
</script>

<script setup lang="ts">
import { Badge, BadgeAnchor, Avatar } from 'vba-heroui-vue'

const variants: Array<'primary' | 'secondary' | 'soft'> = ['primary', 'secondary', 'soft']
const colors: Array<'default' | 'accent' | 'success' | 'warning' | 'danger'> = [
  'default',
  'accent',
  'success',
  'warning',
  'danger',
]
const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg']
const placements: Array<'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'> = [
  'top-right',
  'top-left',
  'bottom-right',
  'bottom-left',
]
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants &amp; colors</h3>
      <div class="space-y-3">
        <div v-for="variant in variants" :key="variant" class="flex flex-wrap items-center gap-3">
          <Badge v-for="color in colors" :key="color" :variant="variant" :color="color">
            {{ color }}
          </Badge>
        </div>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="flex flex-wrap items-center gap-3">
        <Badge v-for="size in sizes" :key="size" :size="size" variant="primary" color="accent">
          {{ size }}
        </Badge>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Placement (anchored)</h3>
      <div class="flex flex-wrap items-center gap-8">
        <BadgeAnchor v-for="placement in placements" :key="placement">
          <Avatar fallback="HU" />
          <Badge :placement="placement" variant="primary" color="danger" size="sm">5</Badge>
        </BadgeAnchor>
      </div>
    </section>
  </div>
</template>
