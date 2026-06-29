<script lang="ts">
export const meta = { title: 'Dropdown', category: 'Collections' }
</script>

<script setup lang="ts">
import { Dropdown } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Basic</h3>
      <Dropdown trigger-class="button button--outline button--md">
        <template #trigger>Open</template>
        <Dropdown.Item>Profile</Dropdown.Item>
        <Dropdown.Item>Settings</Dropdown.Item>
        <Dropdown.Item>Keyboard shortcuts</Dropdown.Item>
      </Dropdown>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With label, separator and danger item</h3>
      <Dropdown trigger-class="button button--outline button--md">
        <template #trigger>Account</template>
        <Dropdown.Label>Signed in as altair</Dropdown.Label>
        <Dropdown.Item>Profile</Dropdown.Item>
        <Dropdown.Item>Settings</Dropdown.Item>
        <Dropdown.Separator />
        <Dropdown.Item danger>Sign out</Dropdown.Item>
      </Dropdown>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Placement</h3>
      <Dropdown trigger-class="button button--outline button--md" side="right" align="start">
        <template #trigger>Open right</template>
        <Dropdown.Item>One</Dropdown.Item>
        <Dropdown.Item>Two</Dropdown.Item>
        <Dropdown.Item disabled>Disabled</Dropdown.Item>
      </Dropdown>
    </section>
  </div>
</template>
