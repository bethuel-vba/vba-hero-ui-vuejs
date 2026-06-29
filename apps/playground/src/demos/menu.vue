<script lang="ts">
export const meta = { title: 'Menu', category: 'Collections' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Menu } from 'vba-heroui-vue'

const single = ref('profile')
const multiple = ref<string[]>(['comments'])
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Basic</h3>
      <div class="w-64 rounded-2xl border border-default bg-overlay">
        <Menu>
          <Menu.Item value="new">New file</Menu.Item>
          <Menu.Item value="open">Open…</Menu.Item>
          <Menu.Item value="save">Save</Menu.Item>
          <Menu.Separator />
          <Menu.Item value="delete" variant="danger">Delete</Menu.Item>
        </Menu>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Single selection</h3>
      <div class="w-64 rounded-2xl border border-default bg-overlay">
        <Menu v-model="single" selection-mode="single">
          <Menu.Item value="profile" selectable>Profile</Menu.Item>
          <Menu.Item value="settings" selectable>Settings</Menu.Item>
          <Menu.Item value="billing" selectable>Billing</Menu.Item>
        </Menu>
      </div>
      <p class="mt-2 text-sm text-muted">Selected: {{ single }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Multiple selection with sections</h3>
      <div class="w-64 rounded-2xl border border-default bg-overlay">
        <Menu v-model="multiple" selection-mode="multiple">
          <Menu.Section label="Notifications">
            <Menu.Item value="comments" selectable indicator="dot">Comments</Menu.Item>
            <Menu.Item value="mentions" selectable indicator="dot">Mentions</Menu.Item>
          </Menu.Section>
          <Menu.Separator />
          <Menu.Section label="Email">
            <Menu.Item value="digest" selectable indicator="dot">Weekly digest</Menu.Item>
          </Menu.Section>
        </Menu>
      </div>
      <p class="mt-2 text-sm text-muted">Selected: {{ multiple.join(', ') || 'none' }}</p>
    </section>
  </div>
</template>
