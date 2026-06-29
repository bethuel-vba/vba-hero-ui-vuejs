<script lang="ts">
export const meta = { title: 'Input Group', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { InputGroup } from 'vba-heroui-vue'
const amount = ref('')
const site = ref('')
const search = ref('')
const bio = ref('')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Prefix</h3>
      <InputGroup class="max-w-xs">
        <InputGroup.Prefix>$</InputGroup.Prefix>
        <InputGroup.Input v-model="amount" type="text" placeholder="0.00" />
      </InputGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Suffix</h3>
      <InputGroup class="max-w-xs">
        <InputGroup.Input v-model="site" placeholder="mysite" />
        <InputGroup.Suffix>.com</InputGroup.Suffix>
      </InputGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Prefix and suffix</h3>
      <InputGroup class="max-w-sm">
        <InputGroup.Prefix>https://</InputGroup.Prefix>
        <InputGroup.Input v-model="search" placeholder="example" />
        <InputGroup.Suffix>/path</InputGroup.Suffix>
      </InputGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Secondary variant</h3>
      <InputGroup class="max-w-xs" variant="secondary">
        <InputGroup.Prefix>@</InputGroup.Prefix>
        <InputGroup.Input placeholder="username" />
      </InputGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">TextArea</h3>
      <InputGroup class="max-w-sm">
        <InputGroup.Prefix>Bio</InputGroup.Prefix>
        <InputGroup.TextArea v-model="bio" :rows="3" placeholder="Tell us about yourself" />
      </InputGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <InputGroup class="max-w-xs" disabled>
        <InputGroup.Prefix>$</InputGroup.Prefix>
        <InputGroup.Input disabled placeholder="0.00" />
      </InputGroup>
    </section>
  </div>
</template>
