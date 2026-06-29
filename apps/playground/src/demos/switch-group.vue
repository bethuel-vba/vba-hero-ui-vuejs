<script lang="ts">
export const meta = { title: 'Switch Group', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { SwitchGroup, Switch, Label } from 'vba-heroui-vue'

const wifi = ref(true)
const bluetooth = ref(false)
const airplane = ref(false)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Vertical</h3>
      <SwitchGroup orientation="vertical">
        <Label>Connectivity</Label>
        <Switch v-model="wifi">Wi-Fi</Switch>
        <Switch v-model="bluetooth">Bluetooth</Switch>
        <Switch v-model="airplane">Airplane mode</Switch>
      </SwitchGroup>
      <p class="mt-3 text-sm text-muted">Wi-Fi: {{ wifi }} · Bluetooth: {{ bluetooth }} · Airplane: {{ airplane }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Horizontal</h3>
      <SwitchGroup orientation="horizontal">
        <Switch :model-value="true">A</Switch>
        <Switch :model-value="false">B</Switch>
        <Switch :model-value="true">C</Switch>
      </SwitchGroup>
    </section>
  </div>
</template>
