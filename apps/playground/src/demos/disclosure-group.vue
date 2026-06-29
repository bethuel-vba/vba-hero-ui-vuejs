<script lang="ts">
export const meta = { title: 'Disclosure Group', category: 'Navigation' }
</script>

<script setup lang="ts">
import { DisclosureGroup } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Single (default)</h3>
      <DisclosureGroup default-value="g1">
        <DisclosureGroup.Item value="g1">
          <template #trigger>Shipping</template>
          We ship worldwide within 3-5 business days.
        </DisclosureGroup.Item>
        <DisclosureGroup.Item value="g2">
          <template #trigger>Returns</template>
          Free returns within 30 days of purchase.
        </DisclosureGroup.Item>
        <DisclosureGroup.Item value="g3">
          <template #trigger>Warranty</template>
          All products include a 1-year limited warranty.
        </DisclosureGroup.Item>
      </DisclosureGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Allows multiple expanded</h3>
      <DisclosureGroup allows-multiple-expanded :default-value="['a', 'b']">
        <DisclosureGroup.Item value="a">
          <template #trigger>First</template>
          First region content.
        </DisclosureGroup.Item>
        <DisclosureGroup.Item value="b">
          <template #trigger>Second</template>
          Second region content.
        </DisclosureGroup.Item>
        <DisclosureGroup.Item value="c">
          <template #trigger>Third</template>
          Third region content.
        </DisclosureGroup.Item>
      </DisclosureGroup>
    </section>
  </div>
</template>
