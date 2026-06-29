<script lang="ts">
export const meta = { title: 'Skeleton', category: 'Feedback' }
</script>

<script setup lang="ts">
import { Skeleton } from 'vba-heroui-vue'

const animations = ['shimmer', 'pulse', 'none'] as const
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Shapes</h3>
      <div class="flex flex-col gap-3" style="max-width: 320px">
        <Skeleton width="100%" height="0.75rem" />
        <Skeleton width="80%" height="0.75rem" />
        <Skeleton width="60%" height="0.75rem" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Circle &amp; Rectangle</h3>
      <div class="flex items-center gap-4">
        <Skeleton width="3rem" height="3rem" class="rounded-full" />
        <Skeleton width="12rem" height="5rem" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Animations</h3>
      <div class="flex flex-col gap-3" style="max-width: 320px">
        <Skeleton v-for="a in animations" :key="a" :animation="a" width="100%" height="1rem" />
      </div>
    </section>
  </div>
</template>
