<script lang="ts">
export const meta = { title: 'Disclosure', category: 'Navigation' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Disclosure } from 'vba-heroui-vue'

const open = ref(true)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default (uncontrolled)</h3>
      <Disclosure default-open>
        <Disclosure.Trigger>What is a disclosure?</Disclosure.Trigger>
        <Disclosure.Content>
          A disclosure is a single collapsible region toggled by its trigger.
        </Disclosure.Content>
      </Disclosure>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Controlled</h3>
      <Disclosure v-model:open="open">
        <Disclosure.Trigger>Toggle me (open = {{ open }})</Disclosure.Trigger>
        <Disclosure.Content>
          This panel's open state is bound to a ref via <code>v-model:open</code>.
        </Disclosure.Content>
      </Disclosure>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <Disclosure disabled>
        <Disclosure.Trigger>Disabled trigger</Disclosure.Trigger>
        <Disclosure.Content>You should not be able to open this.</Disclosure.Content>
      </Disclosure>
    </section>
  </div>
</template>
