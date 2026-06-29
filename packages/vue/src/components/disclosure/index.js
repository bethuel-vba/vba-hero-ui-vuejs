import Disclosure from './Disclosure.vue';
import DisclosureTrigger from './DisclosureTrigger.vue';
import DisclosureContent from './DisclosureContent.vue';
import { defineComponent, h } from 'vue';
const DisclosureBody = defineComponent({
    name: 'DisclosureBody',
    setup(_, { slots, attrs }) {
        return () => h('div', { 'data-slot': 'disclosure-body', class: 'disclosure__body', ...attrs }, slots.default?.());
    },
});
const CompoundDisclosure = Object.assign(Disclosure, {
    Trigger: DisclosureTrigger,
    Content: DisclosureContent,
    Body: DisclosureBody,
});
export { CompoundDisclosure as Disclosure, DisclosureTrigger, DisclosureContent, DisclosureBody };
