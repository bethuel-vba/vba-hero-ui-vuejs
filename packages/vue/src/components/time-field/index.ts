import { defineComponent, h } from 'vue'
import { TimeFieldInput } from 'reka-ui'
import TimeField from './TimeField.vue'

/**
 * A single editable time segment. Pass `:part` from the `segments` slot data of
 * TimeField. Styled with the shared date-input-group segment BEM class.
 */
const TimeFieldInputPart = defineComponent({
  name: 'TimeFieldInput',
  props: { part: { type: String, required: true } },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        TimeFieldInput,
        { part: props.part as never, class: 'date-input-group__segment', 'data-slot': 'date-input-group-segment', ...attrs },
        () => slots.default?.(),
      )
  },
})

const CompoundTimeField = Object.assign(TimeField, {
  Root: TimeField,
  Input: TimeFieldInputPart,
})

export { CompoundTimeField as TimeField, TimeFieldInputPart as TimeFieldInput }
