<script lang="ts">
export const meta = { title: 'Empty State', category: 'Feedback' }
</script>

<script setup lang="ts">
import { Button, EmptyState } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default</h3>
      <EmptyState />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Custom message</h3>
      <EmptyState>No invoices match your filters.</EmptyState>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With composed content</h3>
      <EmptyState>
        <div class="flex flex-col items-center gap-3 py-6 text-center">
          <svg
            width="32"
            height="32"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
            class="text-muted"
          >
            <path
              fill-rule="evenodd"
              d="M2 4a2 2 0 012-2h2.6a1 1 0 01.7.3L8.7 3.7a1 1 0 00.7.3H12a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V4z"
              clip-rule="evenodd"
            />
          </svg>
          <div>
            <p class="text-sm font-medium text-foreground">No projects yet</p>
            <p class="text-sm text-muted">Create your first project to get started.</p>
          </div>
          <Button size="sm">New project</Button>
        </div>
      </EmptyState>
    </section>
  </div>
</template>
