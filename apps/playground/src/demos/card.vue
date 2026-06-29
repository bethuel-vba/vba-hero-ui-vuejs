<script lang="ts">
export const meta = { title: 'Card', category: 'Data Display' }
</script>

<script setup lang="ts">
import { Card, Button } from 'vba-heroui-vue'

const variants: Array<'default' | 'secondary' | 'tertiary' | 'transparent'> = [
  'default',
  'secondary',
  'tertiary',
  'transparent',
]
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Basic</h3>
      <div class="flex flex-wrap gap-4">
        <Card class="w-72">
          <Card.Header>
            <Card.Title>Project Apollo</Card.Title>
            <Card.Description>Launch readiness overview</Card.Description>
          </Card.Header>
          <Card.Content>
            <p class="text-sm text-muted">All systems nominal. Final review scheduled for next week.</p>
          </Card.Content>
          <Card.Footer class="gap-2">
            <Button size="sm" variant="primary">View</Button>
            <Button size="sm" variant="outline">Dismiss</Button>
          </Card.Footer>
        </Card>

        <Card class="w-72" variant="secondary">
          <Card.Header>
            <Card.Title>Storage usage</Card.Title>
            <Card.Description>You have used 64% of your quota</Card.Description>
          </Card.Header>
          <Card.Content>
            <p class="text-sm text-muted">128 GB of 200 GB used across all workspaces.</p>
          </Card.Content>
          <Card.Footer>
            <Button size="sm" variant="secondary">Upgrade</Button>
          </Card.Footer>
        </Card>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <div class="flex flex-wrap gap-4">
        <Card v-for="v in variants" :key="v" class="w-56" :variant="v">
          <Card.Header>
            <Card.Title>{{ v }}</Card.Title>
            <Card.Description>card--{{ v }}</Card.Description>
          </Card.Header>
          <Card.Content>
            <p class="text-sm text-muted">Surface variant preview.</p>
          </Card.Content>
        </Card>
      </div>
    </section>
  </div>
</template>
