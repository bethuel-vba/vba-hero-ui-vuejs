import { defineComponent, h } from 'vue'
import Meter from './Meter.vue'
import { meterVariants } from './meter.styles'

const styles = meterVariants()

const MeterOutput = defineComponent({
  name: 'MeterOutput',
  props: { class: { type: String, default: undefined } },
  setup(props, { slots }) {
    return () =>
      h('span', { 'data-slot': 'meter-output', class: props.class }, slots.default?.())
  },
})

const MeterTrack = defineComponent({
  name: 'MeterTrack',
  props: { class: { type: String, default: undefined } },
  setup(props, { slots }) {
    return () =>
      h(
        'div',
        { 'data-slot': 'meter-track', class: styles.track({ class: props.class }) },
        slots.default?.(),
      )
  },
})

const MeterFill = defineComponent({
  name: 'MeterFill',
  props: {
    percentage: { type: Number, default: 0 },
    class: { type: String, default: undefined },
  },
  setup(props) {
    return () =>
      h('div', {
        'data-slot': 'meter-fill',
        class: styles.fill({ class: props.class }),
        style: { width: `${props.percentage}%` },
      })
  },
})

const CompoundMeter = Object.assign(Meter, {
  Root: Meter,
  Output: MeterOutput,
  Track: MeterTrack,
  Fill: MeterFill,
})

export { CompoundMeter as Meter, Meter as MeterRoot, MeterOutput, MeterTrack, MeterFill }
export { meterVariants } from './meter.styles'
export type { MeterVariants } from './meter.styles'
