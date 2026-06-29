import InputGroup from './InputGroup.vue'
import InputGroupInput from './InputGroupInput.vue'
import InputGroupTextArea from './InputGroupTextArea.vue'
import { defineComponent, h } from 'vue'

const InputGroupPrefix = defineComponent({
  name: 'InputGroupPrefix',
  setup(_, { slots, attrs }) {
    return () => h('div', { class: 'input-group__prefix', 'data-slot': 'input-group-prefix', ...attrs }, slots.default?.())
  },
})

const InputGroupSuffix = defineComponent({
  name: 'InputGroupSuffix',
  setup(_, { slots, attrs }) {
    return () => h('div', { class: 'input-group__suffix', 'data-slot': 'input-group-suffix', ...attrs }, slots.default?.())
  },
})

const CompoundInputGroup = Object.assign(InputGroup, {
  Root: InputGroup,
  Input: InputGroupInput,
  TextArea: InputGroupTextArea,
  Prefix: InputGroupPrefix,
  Suffix: InputGroupSuffix,
})

export {
  CompoundInputGroup as InputGroup,
  InputGroup as InputGroupRoot,
  InputGroupInput,
  InputGroupTextArea,
  InputGroupPrefix,
  InputGroupSuffix,
}

export { inputGroupVariants, type InputGroupVariants } from './input-group.styles'
