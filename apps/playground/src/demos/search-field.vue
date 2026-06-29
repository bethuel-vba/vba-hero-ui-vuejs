<script lang="ts">
export const meta = { title: 'Search Field', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { SearchField } from 'vba-heroui-vue'
const query = ref('')
const filled = ref('heroui')
const lastSubmit = ref('')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <div class="flex flex-wrap items-center gap-3">
        <SearchField v-model="query" variant="primary" placeholder="Search…" />
        <SearchField variant="secondary" placeholder="Search…" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">States</h3>
      <div class="flex flex-wrap items-center gap-3">
        <SearchField v-model="filled" placeholder="With value" @submit="(v) => (lastSubmit = v)" />
        <SearchField placeholder="Disabled" disabled />
      </div>
      <p class="mt-2 text-sm text-muted">Last submitted: {{ lastSubmit || '—' }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Full width</h3>
      <SearchField full-width placeholder="Search the docs…" />
    </section>
  </div>
</template>
