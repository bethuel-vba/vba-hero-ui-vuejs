# Autocomplete

A text input that filters a list of options as the user types and suggests matches in a popover.

## Import

```ts
import { Autocomplete } from 'vba-heroui-vue'
```

`Autocomplete` is a compound component. The named exports `AutocompleteTrigger`, `AutocompletePopover`, `AutocompleteItem`, `AutocompleteGroup`, `AutocompleteLabel`, `AutocompleteSeparator`, and `AutocompleteEmpty` are also available individually. (`Group`, `Label`, `Separator`, and `Empty` are re-exported from `reka-ui`.)

## Usage

```vue
<template>
  <Autocomplete v-model="query">
    <Autocomplete.Trigger placeholder="Search a fruit…" />
    <Autocomplete.Popover>
      <Autocomplete.Item value="apple">Apple</Autocomplete.Item>
      <Autocomplete.Item value="banana">Banana</Autocomplete.Item>
      <Autocomplete.Item value="cherry">Cherry</Autocomplete.Item>
      <Autocomplete.Empty>No results</Autocomplete.Empty>
    </Autocomplete.Popover>
  </Autocomplete>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const query = ref('')
</script>
```

## Compound Parts

| Component | Description |
|-----------|-------------|
| `Autocomplete` | Root container, owns value and open state |
| `Autocomplete.Trigger` | Anchored input with a dropdown indicator |
| `Autocomplete.Popover` | Portalled popover holding the option list |
| `Autocomplete.Item` | A selectable option |
| `Autocomplete.Group` | A group of items (from `reka-ui`) |
| `Autocomplete.Label` | A group label (from `reka-ui`) |
| `Autocomplete.Separator` | A divider (from `reka-ui`) |
| `Autocomplete.Empty` | Shown when no items match (from `reka-ui`) |

## Grouping

```vue
<template>
  <Autocomplete>
    <Autocomplete.Trigger placeholder="Search…" />
    <Autocomplete.Popover>
      <Autocomplete.Group>
        <Autocomplete.Label>Fruits</Autocomplete.Label>
        <Autocomplete.Item value="apple">Apple</Autocomplete.Item>
        <Autocomplete.Item value="banana">Banana</Autocomplete.Item>
      </Autocomplete.Group>
      <Autocomplete.Empty>No results</Autocomplete.Empty>
    </Autocomplete.Popover>
  </Autocomplete>
</template>
```

## Controlled State

The text value is bound with `v-model`; the popover open state is bound with `v-model:open`.

```vue
<template>
  <Autocomplete v-model="query" v-model:open="open">
    <Autocomplete.Trigger placeholder="Search…" />
    <Autocomplete.Popover>
      <Autocomplete.Item value="apple">Apple</Autocomplete.Item>
    </Autocomplete.Popover>
  </Autocomplete>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const query = ref('')
const open = ref(false)
</script>
```

## Props

### Autocomplete

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | — | Input text value (`v-model`) |
| `defaultValue` | `string` | — | Uncontrolled initial text value |
| `open` | `boolean` | — | Controlled popover open state (`v-model:open`) |
| `defaultOpen` | `boolean` | — | Uncontrolled initial open state |
| `disabled` | `boolean` | `false` | Disable the autocomplete |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `openOnFocus` | `boolean` | — | Open the popover on focus |
| `openOnClick` | `boolean` | — | Open the popover on click |
| `ignoreFilter` | `boolean` | — | Disable built-in filtering |

### Autocomplete.Trigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placeholder` | `string` | — | Input placeholder text |
| `fullWidth` | `boolean` | `false` | Expand to full width |

### Autocomplete.Popover

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `position` | `'inline' \| 'popper'` | `'popper'` | Positioning strategy |
| `align` | `'start' \| 'center' \| 'end'` | — | Alignment relative to the trigger |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Preferred side |

### Autocomplete.Item

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `AcceptableValue` | — | Item value (required) |
| `disabled` | `boolean` | `false` | Disable this item |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired when the input text changes (`v-model`) |
| `update:open` | `boolean` | Fired when the popover opens or closes (`v-model:open`) |

## Slots

`Autocomplete.Trigger` exposes an `indicator` slot to replace the dropdown icon. `Autocomplete.Item` exposes an `indicator` slot to replace the selection checkmark.

## Customization

Style via the emitted `data-slot` attributes (`autocomplete`, `autocomplete-trigger`, `autocomplete-popover`, `autocomplete-value`, `autocomplete-indicator`) or override the `.autocomplete`, `.autocomplete__trigger`, and `.autocomplete__popover` classes. The variant adds an `.autocomplete--{variant}` modifier.
