<script lang="ts">
export const meta = { title: 'Modal', category: 'Overlays' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, Button } from 'vba-heroui-vue'

const open = ref(false)
const openScroll = ref(false)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Basic</h3>
      <Button variant="primary" @click="open = true">Open Modal</Button>
      <Modal v-model:open="open" size="md">
        <Modal.Header>
          <Modal.Heading>Confirm changes</Modal.Heading>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to apply these changes? This action updates your
          workspace settings for everyone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline" @click="open = false">Cancel</Button>
          <Button variant="primary" @click="open = false">Apply</Button>
        </Modal.Footer>
      </Modal>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Scrolling body</h3>
      <Button variant="secondary" @click="openScroll = true">Open Long Modal</Button>
      <Modal v-model:open="openScroll" size="lg" scroll-behavior="inside">
        <Modal.Header>
          <Modal.Heading>Terms of Service</Modal.Heading>
        </Modal.Header>
        <Modal.Body>
          <p v-for="i in 12" :key="i" class="mb-3">
            Section {{ i }}. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" @click="openScroll = false">Done</Button>
        </Modal.Footer>
      </Modal>
    </section>
  </div>
</template>
