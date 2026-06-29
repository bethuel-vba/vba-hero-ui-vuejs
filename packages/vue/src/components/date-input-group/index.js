import { defineComponent, h } from 'vue';
import DateInputGroup from './DateInputGroup.vue';
const DateInputGroupPrefix = defineComponent({
    name: 'DateInputGroupPrefix',
    setup(_, { slots, attrs }) {
        return () => h('div', { class: 'date-input-group__prefix', 'data-slot': 'date-input-group-prefix', ...attrs }, slots.default?.());
    },
});
const DateInputGroupSuffix = defineComponent({
    name: 'DateInputGroupSuffix',
    setup(_, { slots, attrs }) {
        return () => h('div', { class: 'date-input-group__suffix', 'data-slot': 'date-input-group-suffix', ...attrs }, slots.default?.());
    },
});
const DateInputGroupInputContainer = defineComponent({
    name: 'DateInputGroupInputContainer',
    setup(_, { slots, attrs }) {
        return () => h('div', { class: 'date-input-group__input-container', 'data-slot': 'date-input-group-input-container', ...attrs }, slots.default?.());
    },
});
/**
 * The segments wrapper inside the group (`.date-input-group__input`).
 * In a reka-driven field the DateField/TimeField/DatePicker root already provides
 * this region; use this part for standalone, non-reka date input groups.
 */
const DateInputGroupInput = defineComponent({
    name: 'DateInputGroupInput',
    setup(_, { slots, attrs }) {
        return () => h('div', { class: 'date-input-group__input', 'data-slot': 'date-input-group-input', ...attrs }, slots.default?.());
    },
});
const CompoundDateInputGroup = Object.assign(DateInputGroup, {
    Root: DateInputGroup,
    Prefix: DateInputGroupPrefix,
    Suffix: DateInputGroupSuffix,
    Input: DateInputGroupInput,
    InputContainer: DateInputGroupInputContainer,
});
export { CompoundDateInputGroup as DateInputGroup, DateInputGroupPrefix, DateInputGroupSuffix, DateInputGroupInput, DateInputGroupInputContainer, };
export { dateInputGroupVariants } from './date-input-group.styles';
