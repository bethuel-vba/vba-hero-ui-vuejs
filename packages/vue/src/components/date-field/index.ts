import { defineComponent, h } from 'vue'
import { DateFieldInput } from 'reka-ui'
import DateField from './DateField.vue'

/**
 * A single editable date segment. Pass `:part` from the `segments` slot data of
 * DateField. Styled with the shared date-input-group segment BEM class.
 */
const DateFieldInputPart = defineComponent({
  name: 'DateFieldInput',
  props: { part: { type: String, required: true } },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DateFieldInput,
        { part: props.part as never, class: 'date-input-group__segment', 'data-slot': 'date-input-group-segment', ...attrs },
        () => slots.default?.(),
      )
  },
})

const CompoundDateField = Object.assign(DateField, {
  Root: DateField,
  Input: DateFieldInputPart,
})

export { CompoundDateField as DateField, DateFieldInputPart as DateFieldInput }
