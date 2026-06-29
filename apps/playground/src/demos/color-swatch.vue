<script lang="ts">
export const meta = { title: 'Color Swatch', category: 'Color' }
</script>

<script setup lang="ts">
import { ColorSwatch } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Colors</h3>
      <div class="flex flex-wrap items-center gap-3">
        <ColorSwatch color="#ef4444" label="Red" />
        <ColorSwatch color="#22c55e" label="Green" />
        <ColorSwatch color="#3b82f6" label="Blue" />
        <ColorSwatch color="hsl(45, 93%, 47%)" label="Amber" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Shapes</h3>
      <div class="flex flex-wrap items-center gap-3">
        <ColorSwatch color="#22c55e" shape="circle" />
        <ColorSwatch color="#22c55e" shape="square" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <div class="flex flex-wrap items-center gap-3">
        <ColorSwatch color="#3b82f6" size="xs" />
        <ColorSwatch color="#3b82f6" size="sm" />
        <ColorSwatch color="#3b82f6" size="md" />
        <ColorSwatch color="#3b82f6" size="lg" />
        <ColorSwatch color="#3b82f6" size="xl" />
      </div>
    </section>
  </div>
</template>
