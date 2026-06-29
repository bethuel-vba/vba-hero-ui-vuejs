import { defineComponent, h } from 'vue'
import ButtonGroup from './ButtonGroup.vue'

const ButtonGroupSeparator = defineComponent({
  name: 'ButtonGroupSeparator',
  props: { class: { type: String, default: undefined } },
  setup(props, { slots }) {
    return () =>
      h(
        'span',
        {
          'aria-hidden': 'true',
          'data-slot': 'button-group-separator',
          class: ['button-group__separator', props.class],
        },
        slots.default?.(),
      )
  },
})

const CompoundButtonGroup = Object.assign(ButtonGroup, {
  Root: ButtonGroup,
  Separator: ButtonGroupSeparator,
})

export { CompoundButtonGroup as ButtonGroup, ButtonGroup as ButtonGroupRoot, ButtonGroupSeparator }
export { buttonGroupVariants } from './button-group.styles'
export type { ButtonGroupVariants } from './button-group.styles'
