import TextField from './TextField.vue'
import TextFieldInput from './TextFieldInput.vue'
import { defineComponent, h } from 'vue'

const TextFieldLabel = defineComponent({
  name: 'TextFieldLabel',
  props: {
    for: { type: String, default: undefined },
    required: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        'label',
        {
          class: ['label', props.required ? 'label--required' : ''].filter(Boolean).join(' '),
          'data-slot': 'label',
          for: props.for,
          ...attrs,
        },
        slots.default?.(),
      )
  },
})

const TextFieldDescription = defineComponent({
  name: 'TextFieldDescription',
  setup(_, { slots, attrs }) {
    return () => h('p', { class: 'description', 'data-slot': 'description', ...attrs }, slots.default?.())
  },
})

const CompoundTextField = Object.assign(TextField, {
  Root: TextField,
  Input: TextFieldInput,
  Label: TextFieldLabel,
  Description: TextFieldDescription,
})

export {
  CompoundTextField as TextField,
  TextField as TextFieldRoot,
  TextFieldInput,
  TextFieldLabel,
  TextFieldDescription,
}

export { textfieldVariants, type TextfieldVariants } from './textfield.styles'
