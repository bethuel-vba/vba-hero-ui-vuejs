<script lang="ts">
export const meta = { title: 'Color Input Group', category: 'Color' }
</script>

<script setup lang="ts">
import { ColorInputGroup } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Prefix + suffix</h3>
      <ColorInputGroup>
        <ColorInputGroup.Prefix>#</ColorInputGroup.Prefix>
        <ColorInputGroup.Input placeholder="ffffff" />
        <ColorInputGroup.Suffix>HEX</ColorInputGroup.Suffix>
      </ColorInputGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <div class="space-y-3">
        <ColorInputGroup variant="primary" full-width>
          <ColorInputGroup.Prefix>#</ColorInputGroup.Prefix>
          <ColorInputGroup.Input placeholder="primary" />
        </ColorInputGroup>
        <ColorInputGroup variant="secondary" full-width>
          <ColorInputGroup.Prefix>#</ColorInputGroup.Prefix>
          <ColorInputGroup.Input placeholder="secondary" />
        </ColorInputGroup>
      </div>
    </section>
  </div>
</template>
