<script lang="ts">
export const meta = { title: 'Button Group', category: 'Buttons' }
</script>

<script setup lang="ts">
import { Button, ButtonGroup } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Horizontal</h3>
      <ButtonGroup>
        <Button variant="outline">Left</Button>
        <Button variant="outline">Center</Button>
        <Button variant="outline">Right</Button>
      </ButtonGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Vertical</h3>
      <ButtonGroup orientation="vertical">
        <Button variant="outline">Top</Button>
        <Button variant="outline">Middle</Button>
        <Button variant="outline">Bottom</Button>
      </ButtonGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With separator</h3>
      <ButtonGroup>
        <Button variant="secondary">Cut</Button>
        <ButtonGroup.Separator />
        <Button variant="secondary">Copy</Button>
        <ButtonGroup.Separator />
        <Button variant="secondary">Paste</Button>
      </ButtonGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Full width</h3>
      <ButtonGroup full-width class="w-80">
        <Button variant="outline">One</Button>
        <Button variant="outline">Two</Button>
      </ButtonGroup>
    </section>
  </div>
</template>
