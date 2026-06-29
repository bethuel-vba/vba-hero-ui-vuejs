<script lang="ts">
export const meta = { title: 'Drawer', category: 'Overlays' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Drawer, Button } from 'vba-heroui-vue'

const openRight = ref(false)
const openBottom = ref(false)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Right placement</h3>
      <Button variant="primary" @click="openRight = true">Open Drawer</Button>
      <Drawer v-model:open="openRight" placement="right">
        <Drawer.Header>
          <Drawer.Title>Filters</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>
          Refine your results using the options below. Changes apply immediately
          to the list in the background.
        </Drawer.Body>
        <Drawer.Footer>
          <Button variant="outline" @click="openRight = false">Reset</Button>
          <Button variant="primary" @click="openRight = false">Apply</Button>
        </Drawer.Footer>
      </Drawer>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Bottom placement (with handle)</h3>
      <Button variant="secondary" @click="openBottom = true">Open Bottom Drawer</Button>
      <Drawer v-model:open="openBottom" placement="bottom">
        <Drawer.Handle />
        <Drawer.Header>
          <Drawer.Title>Share</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body>Choose how you want to share this item.</Drawer.Body>
        <Drawer.Footer>
          <Button variant="primary" @click="openBottom = false">Close</Button>
        </Drawer.Footer>
      </Drawer>
    </section>
  </div>
</template>
