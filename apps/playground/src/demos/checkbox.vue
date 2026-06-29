<script lang="ts">
export const meta = { title: 'Checkbox', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox } from 'vba-heroui-vue'

const checked = ref(true)
const indeterminate = ref<boolean | 'indeterminate'>('indeterminate')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">States</h3>
      <div class="flex flex-wrap items-center gap-6">
        <Checkbox v-model="checked"><template #label>Checked</template></Checkbox>
        <Checkbox :model-value="false"><template #label>Unchecked</template></Checkbox>
        <Checkbox v-model="indeterminate"><template #label>Indeterminate</template></Checkbox>
        <Checkbox :model-value="true" disabled><template #label>Disabled</template></Checkbox>
      </div>
      <p class="mt-3 text-sm text-muted">Model: {{ checked }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <div class="flex flex-wrap items-center gap-6">
        <Checkbox :model-value="true" variant="primary"><template #label>Primary</template></Checkbox>
        <Checkbox :model-value="true" variant="secondary"><template #label>Secondary</template></Checkbox>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With description</h3>
      <Checkbox v-model="checked">
        <template #label>Email notifications</template>
        <template #description>Receive emails about your account activity.</template>
      </Checkbox>
    </section>
  </div>
</template>
