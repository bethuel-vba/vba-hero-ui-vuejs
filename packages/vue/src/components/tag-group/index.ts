import { defineComponent, h } from 'vue'
import { TagsInputInput } from 'reka-ui'
import TagGroup from './TagGroup.vue'
import { tagGroupVariants } from './tag-group.styles'

const TagGroupList = defineComponent({
  name: 'TagGroupList',
  props: { class: { type: String, default: undefined } },
  setup(props, { slots }) {
    const styles = tagGroupVariants()
    return () =>
      h(
        'div',
        { 'data-slot': 'tag-group-list', class: styles.list({ class: props.class }) },
        slots.default?.(),
      )
  },
})

const TagGroupInput = defineComponent({
  name: 'TagGroupInput',
  props: {
    placeholder: { type: String, default: undefined },
    class: { type: String, default: undefined },
  },
  setup(props, { attrs }) {
    return () =>
      h(TagsInputInput, {
        'data-slot': 'tag-group-input',
        placeholder: props.placeholder,
        class: props.class,
        ...attrs,
      })
  },
})

const CompoundTagGroup = Object.assign(TagGroup, {
  Root: TagGroup,
  List: TagGroupList,
  Input: TagGroupInput,
})

export {
  CompoundTagGroup as TagGroup,
  TagGroup as TagGroupRoot,
  TagGroupList,
  TagGroupInput,
}
export { tagGroupVariants } from './tag-group.styles'
export type { TagGroupVariants } from './tag-group.styles'
