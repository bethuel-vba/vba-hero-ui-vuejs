<script lang="ts">
export const meta = { title: 'Kbd', category: 'Typography' }
</script>

<script setup lang="ts">
import { Kbd } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Single keys</h3>
      <div class="flex flex-wrap items-center gap-3">
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>Esc</Kbd>
        <Kbd>Enter</Kbd>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Combinations</h3>
      <div class="flex flex-wrap items-center gap-3">
        <Kbd>⌘ K</Kbd>
        <Kbd>⌘ ⇧ P</Kbd>
        <Kbd>Ctrl C</Kbd>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Light variant</h3>
      <div class="flex flex-wrap items-center gap-3">
        <Kbd variant="light">⌘ S</Kbd>
        <span class="text-sm text-muted">Press <Kbd variant="light">⌘ S</Kbd> to save</span>
      </div>
    </section>
  </div>
</template>
