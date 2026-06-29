<script lang="ts">
export const meta = { title: 'Scroll Shadow', category: 'Layout' }
</script>

<script setup lang="ts">
import { ScrollShadow } from 'vba-heroui-vue'

const items = Array.from({ length: 30 }, (_, i) => `Item ${i + 1}`)
const tags = Array.from({ length: 20 }, (_, i) => `Tag ${i + 1}`)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Vertical</h3>
      <ScrollShadow orientation="vertical" class="h-48 max-w-xs rounded-xl border border-border p-4">
        <div class="space-y-2">
          <p v-for="item in items" :key="item" class="text-sm text-foreground">{{ item }}</p>
        </div>
      </ScrollShadow>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Horizontal</h3>
      <ScrollShadow orientation="horizontal" class="max-w-md rounded-xl border border-border p-4">
        <div class="flex gap-2">
          <span
            v-for="tag in tags"
            :key="tag"
            class="shrink-0 rounded-full bg-default px-3 py-1 text-sm text-foreground"
          >{{ tag }}</span>
        </div>
      </ScrollShadow>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Hidden scrollbar</h3>
      <ScrollShadow
        orientation="vertical"
        hide-scroll-bar
        class="h-48 max-w-xs rounded-xl border border-border p-4"
      >
        <div class="space-y-2">
          <p v-for="item in items" :key="item" class="text-sm text-foreground">{{ item }}</p>
        </div>
      </ScrollShadow>
    </section>
  </div>
</template>
