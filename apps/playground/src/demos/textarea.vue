<script lang="ts">
export const meta = { title: 'Textarea', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Textarea } from 'vba-heroui-vue'
const bio = ref('')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <div class="flex flex-wrap items-start gap-3">
        <Textarea v-model="bio" variant="primary" placeholder="Primary" />
        <Textarea variant="secondary" placeholder="Secondary" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">States</h3>
      <div class="flex flex-wrap items-start gap-3">
        <Textarea placeholder="Invalid" :invalid="true" />
        <Textarea placeholder="Disabled" disabled />
        <Textarea model-value="Read only content" readonly />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Full width &amp; rows</h3>
      <Textarea full-width :rows="6" placeholder="Tell us your story…" />
    </section>
  </div>
</template>
