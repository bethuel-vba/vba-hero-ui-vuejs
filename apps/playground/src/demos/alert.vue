<script lang="ts">
export const meta = { title: 'Alert', category: 'Feedback' }
</script>

<script setup lang="ts">
import { Alert } from 'vba-heroui-vue'

type AlertColor = 'default' | 'accent' | 'success' | 'warning' | 'danger'

const colors: { color: AlertColor; title: string; description: string }[] = [
  { color: 'default', title: 'Heads up', description: 'This is a default alert with neutral styling.' },
  { color: 'accent', title: 'Did you know?', description: 'Accent alerts highlight informational content.' },
  { color: 'success', title: 'Payment received', description: 'Your subscription has been renewed successfully.' },
  { color: 'warning', title: 'Storage almost full', description: 'You have used 90% of your available storage.' },
  { color: 'danger', title: 'Action failed', description: 'We could not save your changes. Please try again.' },
]
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Colors</h3>
      <div class="flex flex-col gap-3" style="max-width: 32rem">
        <Alert v-for="c in colors" :key="c.color" :color="c.color">
          <Alert.Title>{{ c.title }}</Alert.Title>
          <Alert.Description>{{ c.description }}</Alert.Description>
        </Alert>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Title only</h3>
      <div class="flex flex-col gap-3" style="max-width: 32rem">
        <Alert color="success">
          <Alert.Title>Your profile has been updated.</Alert.Title>
        </Alert>
      </div>
    </section>
  </div>
</template>
