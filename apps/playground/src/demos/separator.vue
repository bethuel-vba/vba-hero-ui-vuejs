<script lang="ts">
export const meta = { title: 'Separator', category: 'Layout' }
</script>

<script setup lang="ts">
import { Separator } from 'vba-heroui-vue'

type Variant = 'default' | 'secondary' | 'tertiary'
const variants: Variant[] = ['default', 'secondary', 'tertiary']
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Horizontal</h3>
      <div>
        <p class="text-sm text-foreground">Above the separator</p>
        <Separator class="my-3" orientation="horizontal" />
        <p class="text-sm text-foreground">Below the separator</p>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Vertical</h3>
      <div class="flex h-8 items-center gap-3 text-sm text-foreground">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>Blog</span>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <div class="space-y-4">
        <div v-for="v in variants" :key="v">
          <p class="mb-2 text-xs text-muted">{{ v }}</p>
          <Separator :variant="v" />
        </div>
      </div>
    </section>
  </div>
</template>
