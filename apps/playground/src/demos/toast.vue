<script lang="ts">
export const meta = { title: 'Toast', category: 'Feedback' }
</script>

<script setup lang="ts">
import { Button, Toaster, toast } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Statuses</h3>
      <div class="flex flex-wrap gap-2">
        <Button variant="secondary" @click="toast('Saved to your library')">Default</Button>
        <Button variant="secondary" @click="toast.info('A new version is available')">Info</Button>
        <Button variant="secondary" @click="toast.success('Changes saved successfully')">Success</Button>
        <Button variant="secondary" @click="toast.warning('Your session is about to expire')">Warning</Button>
        <Button variant="secondary" @click="toast.danger('Something went wrong')">Danger</Button>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With description</h3>
      <div class="flex flex-wrap gap-2">
        <Button
          variant="secondary"
          @click="toast.success('Upload complete', { description: 'report-q3.pdf is ready to share.' })"
        >
          Title + description
        </Button>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Controls</h3>
      <div class="flex flex-wrap gap-2">
        <Button variant="tertiary" @click="toast.clear()">Clear all</Button>
      </div>
    </section>

    <Toaster />
  </div>
</template>
