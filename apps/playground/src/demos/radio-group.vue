<script lang="ts">
export const meta = { title: 'Radio Group', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Radio, RadioItem, Label } from 'vba-heroui-vue'

const vertical = ref('a')
const horizontal = ref('1')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Vertical (default)</h3>
      <Radio v-model="vertical" orientation="vertical">
        <Label>Direction</Label>
        <RadioItem value="a"><template #label>Option A</template></RadioItem>
        <RadioItem value="b"><template #label>Option B</template></RadioItem>
        <RadioItem value="c"><template #label>Option C</template></RadioItem>
      </Radio>
      <p class="mt-3 text-sm text-muted">Selected: {{ vertical }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Horizontal</h3>
      <Radio v-model="horizontal" orientation="horizontal">
        <RadioItem value="1"><template #label>One</template></RadioItem>
        <RadioItem value="2"><template #label>Two</template></RadioItem>
        <RadioItem value="3"><template #label>Three</template></RadioItem>
      </Radio>
      <p class="mt-3 text-sm text-muted">Selected: {{ horizontal }}</p>
    </section>
  </div>
</template>
