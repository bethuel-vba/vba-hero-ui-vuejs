<script lang="ts">
export const meta = { title: 'List Box', category: 'Collections' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ListBox } from 'vba-heroui-vue'

const single = ref('cat')
const multiple = ref<string[]>(['cat', 'dog'])
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Single selection</h3>
      <div class="w-64 rounded-2xl border border-default bg-overlay">
        <ListBox v-model="single">
          <ListBox.Item value="cat">Cat</ListBox.Item>
          <ListBox.Item value="dog">Dog</ListBox.Item>
          <ListBox.Item value="rabbit">Rabbit</ListBox.Item>
          <ListBox.Item value="hamster" disabled>Hamster</ListBox.Item>
        </ListBox>
      </div>
      <p class="mt-2 text-sm text-muted">Selected: {{ single }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Multiple selection with sections</h3>
      <div class="w-64 rounded-2xl border border-default bg-overlay">
        <ListBox v-model="multiple" selection-mode="multiple">
          <ListBox.Section label="Pets">
            <ListBox.Item value="cat">Cat</ListBox.Item>
            <ListBox.Item value="dog">Dog</ListBox.Item>
          </ListBox.Section>
          <ListBox.Section label="Wild">
            <ListBox.Item value="fox">Fox</ListBox.Item>
            <ListBox.Item value="wolf" variant="danger">Wolf</ListBox.Item>
          </ListBox.Section>
        </ListBox>
      </div>
      <p class="mt-2 text-sm text-muted">Selected: {{ multiple.join(', ') || 'none' }}</p>
    </section>
  </div>
</template>
