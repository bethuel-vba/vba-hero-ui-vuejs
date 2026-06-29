<script lang="ts">
export const meta = { title: 'Pagination', category: 'Navigation' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Pagination } from 'vba-heroui-vue'

const page = ref(1)
const pageSm = ref(3)
const pageLg = ref(5)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default (page {{ page }})</h3>
      <Pagination v-model="page" :total="100" :per-page="10" />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Small</h3>
      <Pagination v-model="pageSm" :total="100" :per-page="10" size="sm" />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Large</h3>
      <Pagination v-model="pageLg" :total="200" :per-page="10" size="lg" />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Many pages with siblings</h3>
      <Pagination :model-value="8" :total="300" :per-page="10" :siblings="2" />
    </section>
  </div>
</template>
