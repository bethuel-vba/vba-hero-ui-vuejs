<script lang="ts">
export const meta = { title: 'Link', category: 'Navigation' }
</script>

<script setup lang="ts">
import { Link } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default</h3>
      <div class="flex flex-wrap items-center gap-4">
        <Link href="#">Internal link</Link>
        <Link href="https://heroui.com" external>External link</Link>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">States</h3>
      <div class="flex flex-wrap items-center gap-4">
        <Link href="#">Active</Link>
        <Link disabled>Disabled</Link>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Inline</h3>
      <p class="text-sm">
        Read more in the <Link href="#">documentation</Link> or visit our
        <Link href="https://github.com" external>GitHub</Link> repository.
      </p>
    </section>
  </div>
</template>
