# Tag Group

An editable list of tags with keyboard support — add, remove, and paste tags. Built on Reka UI's `TagsInput`.

## Import

```ts
import { TagGroup, Tag } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { TagGroup, Tag } from 'vba-heroui-vue'

const tags = ref(['vue', 'tailwind'])
</script>

<template>
  <TagGroup v-model="tags">
    <TagGroup.List>
      <Tag v-for="t in tags" :key="t" :value="t" />
    </TagGroup.List>
    <TagGroup.Input placeholder="Add a tag…" />
  </TagGroup>
</template>
```

`TagGroup` is the editable container (manages the `string[]` value). Render one [`Tag`](/components/tag) per value inside `TagGroup.List`, and a `TagGroup.Input` to type new tags (press <kbd>Enter</kbd> to add, <kbd>Backspace</kbd> to remove the last).

## Options

```vue
<template>
  <!-- allow duplicate values and add tags on paste -->
  <TagGroup v-model="tags" duplicate add-on-paste>
    <TagGroup.List>
      <Tag v-for="t in tags" :key="t" :value="t" />
    </TagGroup.List>
    <TagGroup.Input />
  </TagGroup>
</template>
```

## Disabled

```vue
<template>
  <TagGroup v-model="tags" disabled>
    <TagGroup.List>
      <Tag v-for="t in tags" :key="t" :value="t" />
    </TagGroup.List>
  </TagGroup>
</template>
```

## Parts

| Part | Element | Description |
|------|---------|-------------|
| `TagGroup` (`TagGroup.Root`) | `TagsInputRoot` | Editable container that owns the value |
| `TagGroup.List` | `div` | Wraps the rendered tags |
| `TagGroup.Input` | `TagsInputInput` | Text field to add new tags |

## Props (TagGroup)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string[]` | — | Current tags (use with `v-model`) |
| `defaultValue` | `string[]` | — | Initial tags when uncontrolled |
| `disabled` | `boolean` | `false` | Disable the whole group |
| `duplicate` | `boolean` | `false` | Allow duplicate tag values |
| `addOnPaste` | `boolean` | `false` | Add tag(s) on paste |
| `class` | `string` | — | Extra classes on the root |

### TagGroup.Input props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `placeholder` | `string` | — | Input placeholder |
| `class` | `string` | — | Extra classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string[]` | Fired when tags change (add/remove) |

## Customization

Style via the `.tag-group` and `.tag-group__list` BEM classes, or pass `class`. The variant slots are exposed as `tagGroupVariants`.
