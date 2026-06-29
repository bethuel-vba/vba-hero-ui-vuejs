<script lang="ts">
export const meta = { title: 'Combo Box', category: 'Collections' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ComboBox } from 'vba-heroui-vue'

const value = ref('')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Basic</h3>
      <div class="w-72">
        <ComboBox v-model="value">
          <ComboBox.InputGroup placeholder="Search a framework" />
          <ComboBox.Popover>
            <ComboBox.Item value="vue">Vue</ComboBox.Item>
            <ComboBox.Item value="react">React</ComboBox.Item>
            <ComboBox.Item value="svelte">Svelte</ComboBox.Item>
            <ComboBox.Item value="angular">Angular</ComboBox.Item>
            <ComboBox.Item value="solid">Solid</ComboBox.Item>
          </ComboBox.Popover>
        </ComboBox>
      </div>
      <p class="mt-2 text-sm text-muted">Selected: {{ value || 'none' }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Full width</h3>
      <ComboBox full-width>
        <ComboBox.InputGroup placeholder="Pick a country" full-width />
        <ComboBox.Popover>
          <ComboBox.Item value="no">Norway</ComboBox.Item>
          <ComboBox.Item value="jp">Japan</ComboBox.Item>
          <ComboBox.Item value="fr">France</ComboBox.Item>
        </ComboBox.Popover>
      </ComboBox>
    </section>
  </div>
</template>
