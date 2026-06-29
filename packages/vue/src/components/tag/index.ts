import { defineComponent, h } from 'vue'
import { TagsInputItemText, TagsInputItemDelete } from 'reka-ui'
import Tag from './Tag.vue'

const TagText = defineComponent({
  name: 'TagText',
  props: { class: { type: String, default: undefined } },
  setup(props, { slots }) {
    return () =>
      h(TagsInputItemText, { class: props.class }, () => slots.default?.())
  },
})

const TagRemoveButton = defineComponent({
  name: 'TagRemoveButton',
  props: { class: { type: String, default: undefined } },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        TagsInputItemDelete,
        {
          'aria-label': 'Remove tag',
          'data-slot': 'tag-remove-button',
          class: ['tag__remove-button', props.class],
          ...attrs,
        },
        () => slots.default?.() ?? '×',
      )
  },
})

const CompoundTag = Object.assign(Tag, {
  Root: Tag,
  Text: TagText,
  RemoveButton: TagRemoveButton,
})

export { CompoundTag as Tag, Tag as TagRoot, TagText, TagRemoveButton }
