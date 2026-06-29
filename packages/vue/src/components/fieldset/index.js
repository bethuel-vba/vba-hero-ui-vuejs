import Fieldset from './Fieldset.vue';
import { cn } from '@heroui-vue/core';
import { defineComponent, h } from 'vue';
const FieldsetLegend = defineComponent({
    name: 'FieldsetLegend',
    props: { class: { type: String, default: undefined } },
    setup(props, { slots, attrs }) {
        return () => h('legend', { class: cn('fieldset__legend', props.class), 'data-slot': 'fieldset-legend', ...attrs }, slots.default?.());
    },
});
const FieldGroup = defineComponent({
    name: 'FieldGroup',
    props: { class: { type: String, default: undefined } },
    setup(props, { slots, attrs }) {
        return () => h('div', { class: cn('fieldset__field_group', props.class), 'data-slot': 'fieldset-field-group', ...attrs }, slots.default?.());
    },
});
const FieldsetActions = defineComponent({
    name: 'FieldsetActions',
    props: { class: { type: String, default: undefined } },
    setup(props, { slots, attrs }) {
        return () => h('div', { class: cn('fieldset__actions', props.class), 'data-slot': 'fieldset-actions', ...attrs }, slots.default?.());
    },
});
const CompoundFieldset = Object.assign(Fieldset, {
    Legend: FieldsetLegend,
    Group: FieldGroup,
    Actions: FieldsetActions,
});
export { CompoundFieldset as Fieldset, FieldsetLegend, FieldGroup, FieldsetActions };
