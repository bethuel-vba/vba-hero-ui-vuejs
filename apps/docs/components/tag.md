# Tag

A single removable tag, used inside a [`TagGroup`](/components/tag-group). Built on Reka UI's `TagsInputItem`.

## Import

```ts
import { Tag } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { TagGroup, Tag } from 'vba-heroui-vue'

const tags = ref(['design', 'engineering'])
</script>

<template>
  <TagGroup v-model="tags">
    <TagGroup.List>
      <Tag v-for="t in tags" :key="t" :value="t" />
    </TagGroup.List>
    <TagGroup.Input placeholder="Add…" />
  </TagGroup>
</template>
```

By default a `Tag` renders its value text plus a remove (×) button.

## Custom content

Override the label and the remove icon via slots:

```vue
<template>
  <Tag :value="tag.id">
    <span>{{ tag.label }}</span>
    <template #remove>
      <svg viewBox="0 0 24 24" width="14" height="14">…</svg>
    </template>
  </Tag>
</template>
```

You can also compose explicitly with the parts:

```vue
<template>
  <Tag :value="t">
    <Tag.Text />
    <Tag.RemoveButton />
  </Tag>
</template>
```

## Parts

| Part | Element | Description |
|------|---------|-------------|
| `Tag` (`Tag.Root`) | `TagsInputItem` | The tag item; requires `value` |
| `Tag.Text` | `TagsInputItemText` | The tag label text |
| `Tag.RemoveButton` | `TagsInputItemDelete` | Removes the tag (has `aria-label="Remove tag"`) |

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | **Required.** The tag's value |
| `disabled` | `boolean` | `false` | Disable this tag |
| `class` | `string` | — | Extra classes on the tag |

## Slots

| Slot | Description |
|------|-------------|
| default | Tag content (defaults to the value text) |
| `remove` | Custom remove-button content (defaults to `×`) |

## Customization

Style via the `.tag` and `.tag__remove` BEM classes, or pass `class`.
