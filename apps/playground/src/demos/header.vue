<script lang="ts">
export const meta = { title: 'Header', category: 'Layout' }
</script>

<script setup lang="ts">
import { Header, Separator } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Basic</h3>
      <Header>Section header</Header>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">As a list group label</h3>
      <div class="max-w-xs rounded-xl border border-border p-1">
        <Header>Account</Header>
        <div class="px-2 py-1.5 text-sm text-foreground">Profile</div>
        <div class="px-2 py-1.5 text-sm text-foreground">Billing</div>
        <Separator class="my-1" />
        <Header>Workspace</Header>
        <div class="px-2 py-1.5 text-sm text-foreground">Members</div>
        <div class="px-2 py-1.5 text-sm text-foreground">Settings</div>
      </div>
    </section>
  </div>
</template>
