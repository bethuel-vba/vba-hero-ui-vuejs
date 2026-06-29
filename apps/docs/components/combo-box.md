# ComboBox

A combination of a text input and a dropdown list, letting users filter and pick one or more options.

## Import

```ts
import { ComboBox } from 'vba-heroui-vue'
```

`ComboBox` is a compound component. The named exports `ComboBoxInputGroup`, `ComboBoxPopover`, `ComboBoxItem`, `ComboBoxGroup`, `ComboBoxLabel`, `ComboBoxSeparator`, and `ComboBoxEmpty` are also available individually. (`Group`, `Label`, `Separator`, and `Empty` are re-exported from `reka-ui`.)

## Usage

```vue
<template>
  <ComboBox v-model="selected">
    <ComboBox.InputGroup placeholder="Pick a fruit…" />
    <ComboBox.Popover>
      <ComboBox.Item value="apple">Apple</ComboBox.Item>
      <ComboBox.Item value="banana">Banana</ComboBox.Item>
      <ComboBox.Item value="cherry">Cherry</ComboBox.Item>
      <ComboBox.Empty>No results</ComboBox.Empty>
    </ComboBox.Popover>
  </ComboBox>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref('')
</script>
```

## Compound Parts

| Component | Description |
|-----------|-------------|
| `ComboBox` | Root container, owns value and open state |
| `ComboBox.InputGroup` | Input plus dropdown trigger |
| `ComboBox.Popover` | Portalled popover holding the option list |
| `ComboBox.Item` | A selectable option |
| `ComboBox.Group` | A group of items (from `reka-ui`) |
| `ComboBox.Label` | A group label (from `reka-ui`) |
| `ComboBox.Separator` | A divider (from `reka-ui`) |
| `ComboBox.Empty` | Shown when no items match (from `reka-ui`) |

## Grouping

```vue
<template>
  <ComboBox>
    <ComboBox.InputGroup placeholder="Search…" />
    <ComboBox.Popover>
      <ComboBox.Group>
        <ComboBox.Label>Fruits</ComboBox.Label>
        <ComboBox.Item value="apple">Apple</ComboBox.Item>
        <ComboBox.Item value="banana">Banana</ComboBox.Item>
      </ComboBox.Group>
      <ComboBox.Empty>No results</ComboBox.Empty>
    </ComboBox.Popover>
  </ComboBox>
</template>
```

## Controlled State

The selected value is bound with `v-model`; the popover open state is bound with `v-model:open`.

```vue
<template>
  <ComboBox v-model="selected" v-model:open="open">
    <ComboBox.InputGroup placeholder="Search…" />
    <ComboBox.Popover>
      <ComboBox.Item value="apple">Apple</ComboBox.Item>
    </ComboBox.Popover>
  </ComboBox>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref('')
const open = ref(false)
</script>
```

## Multiple Selection

```vue
<template>
  <ComboBox v-model="selected" multiple>
    <ComboBox.InputGroup placeholder="Pick fruits…" />
    <ComboBox.Popover>
      <ComboBox.Item value="apple">Apple</ComboBox.Item>
      <ComboBox.Item value="banana">Banana</ComboBox.Item>
      <ComboBox.Item value="cherry">Cherry</ComboBox.Item>
    </ComboBox.Popover>
  </ComboBox>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const selected = ref<string[]>([])
</script>
```

## Props

### ComboBox

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `AcceptableValue \| AcceptableValue[]` | — | Selected value(s) (`v-model`) |
| `defaultValue` | `AcceptableValue \| AcceptableValue[]` | — | Uncontrolled initial value |
| `open` | `boolean` | — | Controlled popover open state (`v-model:open`) |
| `defaultOpen` | `boolean` | — | Uncontrolled initial open state |
| `multiple` | `boolean` | `false` | Allow multiple selection |
| `disabled` | `boolean` | `false` | Disable the combo box |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `openOnFocus` | `boolean` | — | Open the popover on focus |
| `openOnClick` | `boolean` | — | Open the popover on click |
| `ignoreFilter` | `boolean` | — | Disable built-in filtering |

### ComboBox.InputGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placeholder` | `string` | — | Input placeholder text |
| `fullWidth` | `boolean` | `false` | Expand to full width |

### ComboBox.Popover

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `position` | `'inline' \| 'popper'` | `'popper'` | Positioning strategy |
| `align` | `'start' \| 'center' \| 'end'` | — | Alignment relative to the input |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'bottom'` | Preferred side |

### ComboBox.Item

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `AcceptableValue` | — | Item value (required) |
| `disabled` | `boolean` | `false` | Disable this item |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `AcceptableValue \| AcceptableValue[]` | Fired when selection changes (`v-model`) |
| `update:open` | `boolean` | Fired when the popover opens or closes (`v-model:open`) |

## Slots

`ComboBox.InputGroup` exposes an `input` slot and a `trigger` slot (the latter replaces the default chevron icon). `ComboBox.Item` exposes an `indicator` slot to replace the selection checkmark.

## Customization

Style via the emitted `data-slot` attributes (`combo-box`, `combo-box-trigger`, `combo-box-popover`, `input`, `list-box-item`) or override the `.combo-box`, `.combo-box__input-group`, and `.combo-box__popover` classes. `fullWidth` adds a `.combo-box--full-width` modifier.
