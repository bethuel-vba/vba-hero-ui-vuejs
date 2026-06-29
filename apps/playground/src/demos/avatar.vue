<script lang="ts">
export const meta = { title: 'Avatar', category: 'Data Display' }
</script>

<script setup lang="ts">
import { Avatar } from 'vba-heroui-vue'

const img = 'https://i.pravatar.cc/150?img=12'
const colors = ['default', 'accent', 'success', 'warning', 'danger'] as const
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Image</h3>
      <div class="flex flex-wrap items-center gap-3">
        <Avatar size="sm" :src="img" alt="User" />
        <Avatar size="md" :src="img" alt="User" />
        <Avatar size="lg" :src="img" alt="User" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes (initials fallback)</h3>
      <div class="flex flex-wrap items-center gap-3">
        <Avatar size="sm" fallback="AV" />
        <Avatar size="md" fallback="AV" />
        <Avatar size="lg" fallback="AV" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Fallback colors (default variant)</h3>
      <div class="flex flex-wrap items-center gap-3">
        <Avatar v-for="c in colors" :key="c" :color="c" fallback="HU" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Soft variant</h3>
      <div class="flex flex-wrap items-center gap-3">
        <Avatar v-for="c in colors" :key="c" variant="soft" :color="c" fallback="HU" />
      </div>
    </section>
  </div>
</template>
