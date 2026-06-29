# Search Field

A text input tailored for search, with a search icon and a clear button that appears once text is entered.

## Import

```ts
import { SearchField } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SearchField } from 'vba-heroui-vue'

const query = ref('')
</script>

<template>
  <SearchField v-model="query" placeholder="Search…" />
</template>
```

## Handling Submit and Clear

`submit` fires when the user presses Enter; `clear` fires when the clear button is pressed (the value is also reset).

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SearchField } from 'vba-heroui-vue'

const query = ref('')

function onSubmit(value: string) {
  console.log('search for', value)
}
</script>

<template>
  <SearchField
    v-model="query"
    placeholder="Search…"
    @submit="onSubmit"
    @clear="() => console.log('cleared')"
  />
</template>
```

## Disabled and Readonly

```vue
<template>
  <SearchField v-model="query" disabled />
  <SearchField v-model="query" readonly />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | — | Current text (use with `v-model`) |
| `placeholder` | `string` | — | Input placeholder |
| `disabled` | `boolean` | `false` | Disable interactions |
| `readonly` | `boolean` | `false` | Make the field read-only |
| `name` | `string` | — | Form field name |
| `id` | `string` | — | Element id |
| `class` | `string` | — | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired as the text changes |
| `clear` | — | Fired when the clear button is pressed |
| `submit` | `string` | Fired with the current value when Enter is pressed |
