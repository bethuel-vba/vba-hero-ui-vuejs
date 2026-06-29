import Accordion from './Accordion.vue'
import { AccordionItem, AccordionHeader, AccordionTrigger, AccordionContent, injectAccordionItemContext } from 'reka-ui'
import { defineComponent, h } from 'vue'

const AccordionItemWrap = defineComponent({
  name: 'AccordionItem',
  props: { value: { type: String, required: true } },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        AccordionItem,
        { class: 'accordion__item', 'data-slot': 'accordion-item', value: props.value, ...attrs },
        () => slots.default?.(),
      )
  },
})

const AccordionTriggerWrap = defineComponent({
  name: 'AccordionTrigger',
  setup(_, { slots, attrs }) {
    const itemContext = injectAccordionItemContext()
    return () =>
      h(AccordionHeader, { class: 'accordion__heading', as: 'h3', 'data-slot': 'accordion-heading' }, () =>
        h(
          AccordionTrigger,
          { class: 'accordion__trigger', 'data-slot': 'accordion-trigger', ...attrs },
          () => [
            slots.default?.(),
            h(
              'svg',
              {
                class: 'accordion__indicator',
                'data-slot': 'accordion-indicator',
                'data-state': itemContext.dataState.value,
                'aria-hidden': 'true',
                viewBox: '0 0 16 16',
                fill: 'currentColor',
              },
              [
                h('path', {
                  'fill-rule': 'evenodd',
                  d: 'M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z',
                  'clip-rule': 'evenodd',
                }),
              ],
            ),
          ],
        ),
      )
  },
})

const AccordionPanel = defineComponent({
  name: 'AccordionPanel',
  setup(_, { slots, attrs }) {
    return () =>
      h(
        AccordionContent,
        { class: 'accordion__panel', 'data-slot': 'accordion-panel', ...attrs },
        () =>
          h('div', { class: 'accordion__body', 'data-slot': 'accordion-body' }, [
            h('div', { class: 'accordion__body-inner' }, slots.default?.()),
          ]),
      )
  },
})

const CompoundAccordion = Object.assign(Accordion, {
  Item: AccordionItemWrap,
  Trigger: AccordionTriggerWrap,
  Panel: AccordionPanel,
})
export {
  CompoundAccordion as Accordion,
  AccordionItemWrap as AccordionItem,
  AccordionTriggerWrap as AccordionTrigger,
  AccordionPanel,
}
