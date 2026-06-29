<script lang="ts">
export const meta = { title: 'Checkbox Group', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { CheckboxGroup, Checkbox, Label } from 'vba-heroui-vue'

const selected = ref<string[]>(['react'])
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Frameworks</h3>
      <CheckboxGroup v-model="selected">
        <Label>Pick your frameworks</Label>
        <Checkbox value="react"><template #label>React</template></Checkbox>
        <Checkbox value="vue"><template #label>Vue</template></Checkbox>
        <Checkbox value="svelte"><template #label>Svelte</template></Checkbox>
        <Checkbox value="angular" disabled><template #label>Angular (disabled)</template></Checkbox>
      </CheckboxGroup>
      <p class="mt-3 text-sm text-muted">Selected: {{ selected.join(', ') || 'none' }}</p>
    </section>
  </div>
</template>
