import { defineComponent, h } from 'vue'
import { ToggleGroupItem } from 'reka-ui'
import ToggleButtonGroup from './ToggleButtonGroup.vue'

const ToggleButtonGroupItem = defineComponent({
  name: 'ToggleButtonGroupItem',
  props: {
    value: { type: String, required: true },
    disabled: { type: Boolean, default: undefined },
    class: { type: String, default: undefined },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        ToggleGroupItem,
        {
          value: props.value,
          disabled: props.disabled,
          'data-slot': 'toggle-button',
          class: ['toggle-button', props.class],
          ...attrs,
        },
        () => slots.default?.(),
      )
  },
})

const ToggleButtonGroupSeparator = defineComponent({
  name: 'ToggleButtonGroupSeparator',
  props: { class: { type: String, default: undefined } },
  setup(props) {
    return () =>
      h('span', {
        'aria-hidden': 'true',
        'data-slot': 'toggle-button-group-separator',
        class: ['toggle-button-group__separator', props.class],
      })
  },
})

const CompoundToggleButtonGroup = Object.assign(ToggleButtonGroup, {
  Root: ToggleButtonGroup,
  Item: ToggleButtonGroupItem,
  Separator: ToggleButtonGroupSeparator,
})

export {
  CompoundToggleButtonGroup as ToggleButtonGroup,
  ToggleButtonGroup as ToggleButtonGroupRoot,
  ToggleButtonGroupItem,
  ToggleButtonGroupSeparator,
}
export { toggleButtonGroupVariants } from './toggle-button-group.styles'
export type { ToggleButtonGroupVariants } from './toggle-button-group.styles'
