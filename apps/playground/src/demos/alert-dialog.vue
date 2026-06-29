<script lang="ts">
export const meta = { title: 'Alert Dialog', category: 'Overlays' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { AlertDialog, Button } from 'vba-heroui-vue'

const openDanger = ref(false)
const openWarning = ref(false)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Destructive action</h3>
      <Button variant="danger" @click="openDanger = true">Delete account</Button>
      <AlertDialog v-model:open="openDanger" size="sm">
        <AlertDialog.Header>
          <AlertDialog.Icon status="danger" />
          <AlertDialog.Heading>Delete account?</AlertDialog.Heading>
        </AlertDialog.Header>
        <AlertDialog.Body>
          This permanently removes your account and all associated data. This
          action cannot be undone.
        </AlertDialog.Body>
        <AlertDialog.Footer>
          <Button variant="outline" @click="openDanger = false">Cancel</Button>
          <Button variant="danger" @click="openDanger = false">Delete</Button>
        </AlertDialog.Footer>
      </AlertDialog>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Warning</h3>
      <Button variant="secondary" @click="openWarning = true">Discard changes</Button>
      <AlertDialog v-model:open="openWarning" size="sm">
        <AlertDialog.Header>
          <AlertDialog.Icon status="warning" />
          <AlertDialog.Heading>Discard unsaved changes?</AlertDialog.Heading>
        </AlertDialog.Header>
        <AlertDialog.Body>You have edits that have not been saved yet.</AlertDialog.Body>
        <AlertDialog.Footer>
          <Button variant="outline" @click="openWarning = false">Keep editing</Button>
          <Button variant="primary" @click="openWarning = false">Discard</Button>
        </AlertDialog.Footer>
      </AlertDialog>
    </section>
  </div>
</template>
