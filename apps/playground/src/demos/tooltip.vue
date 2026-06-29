<script lang="ts">
export const meta = { title: 'Tooltip', category: 'Overlays' }
</script>

<script setup lang="ts">
import { Tooltip, Button } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Placements</h3>
      <div class="flex flex-wrap gap-2">
        <Tooltip content="Tooltip on top" side="top">
          <Button variant="outline">Top</Button>
        </Tooltip>
        <Tooltip content="Tooltip on bottom" side="bottom">
          <Button variant="outline">Bottom</Button>
        </Tooltip>
        <Tooltip content="Tooltip on left" side="left">
          <Button variant="outline">Left</Button>
        </Tooltip>
        <Tooltip content="Tooltip on right" side="right">
          <Button variant="outline">Right</Button>
        </Tooltip>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Rich content slot</h3>
      <Tooltip side="top">
        <Button variant="primary">Hover me</Button>
        <template #content>
          <span class="font-medium">Keyboard shortcut:</span> Ctrl + K
        </template>
      </Tooltip>
    </section>
  </div>
</template>
