<script lang="ts">
export const meta = { title: 'Fieldset', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Fieldset, TextField, Label, Description, Button } from 'vba-heroui-vue'
const first = ref('')
const last = ref('')
const company = ref('')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default</h3>
      <Fieldset class="max-w-sm">
        <Fieldset.Legend>Personal details</Fieldset.Legend>
        <Fieldset.Group>
          <TextField full-width>
            <Label for="fs-first">First name</Label>
            <TextField.Input id="fs-first" v-model="first" placeholder="Jane" />
          </TextField>
          <TextField full-width>
            <Label for="fs-last">Last name</Label>
            <TextField.Input id="fs-last" v-model="last" placeholder="Doe" />
          </TextField>
        </Fieldset.Group>
        <Fieldset.Actions>
          <Button variant="primary">Save</Button>
          <Button variant="outline">Cancel</Button>
        </Fieldset.Actions>
      </Fieldset>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <Fieldset class="max-w-sm" disabled>
        <Fieldset.Legend>Company (locked)</Fieldset.Legend>
        <Fieldset.Group>
          <TextField full-width disabled>
            <Label for="fs-co" is-disabled>Company name</Label>
            <TextField.Input id="fs-co" v-model="company" disabled placeholder="Acme Inc." />
            <Description>Contact support to change this.</Description>
          </TextField>
        </Fieldset.Group>
      </Fieldset>
    </section>
  </div>
</template>
