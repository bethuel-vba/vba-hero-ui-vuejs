<script lang="ts">
export const meta = { title: 'Accordion', category: 'Navigation' }
</script>

<script setup lang="ts">
import { Accordion } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default (single)</h3>
      <Accordion default-value="item-1">
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
          <Accordion.Panel>Yes. It follows the WAI-ARIA disclosure pattern.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Is it styled?</Accordion.Trigger>
          <Accordion.Panel>Yes. It ships with HeroUI styles out of the box.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="item-3">
          <Accordion.Trigger>Is it animated?</Accordion.Trigger>
          <Accordion.Panel>Yes. The panel height and opacity are animated.</Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Multiple</h3>
      <Accordion type="multiple" :default-value="['a', 'b']">
        <Accordion.Item value="a">
          <Accordion.Trigger>First section</Accordion.Trigger>
          <Accordion.Panel>Content for the first section.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Trigger>Second section</Accordion.Trigger>
          <Accordion.Panel>Content for the second section.</Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Surface variant</h3>
      <Accordion variant="surface" default-value="s1">
        <Accordion.Item value="s1">
          <Accordion.Trigger>Surface item one</Accordion.Trigger>
          <Accordion.Panel>Wrapped in a surface container with rounded corners.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="s2">
          <Accordion.Trigger>Surface item two</Accordion.Trigger>
          <Accordion.Panel>Second surface item content.</Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </section>
  </div>
</template>
