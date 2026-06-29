import NumberField from './NumberField.vue';
import { NumberFieldRoot, NumberFieldInput, NumberFieldIncrement, NumberFieldDecrement } from 'reka-ui';
import { defineComponent, h } from 'vue';
const NumberFieldGroup = defineComponent({
    name: 'NumberFieldGroup',
    setup(_, { slots, attrs }) {
        return () => h('div', { class: 'number-field__group', 'data-slot': 'number-field-group', ...attrs }, slots.default?.());
    },
});
const NumberFieldInputPart = defineComponent({
    name: 'NumberFieldInput',
    setup(_, { attrs }) {
        return () => h(NumberFieldInput, { class: 'number-field__input', 'data-slot': 'number-field-input', ...attrs });
    },
});
const NumberFieldIncrementButton = defineComponent({
    name: 'NumberFieldIncrementButton',
    setup(_, { slots, attrs }) {
        return () => h(NumberFieldIncrement, { slot: 'increment', class: 'number-field__increment-button', 'data-slot': 'number-field-increment-button', ...attrs }, () => slots.default?.());
    },
});
const NumberFieldDecrementButton = defineComponent({
    name: 'NumberFieldDecrementButton',
    setup(_, { slots, attrs }) {
        return () => h(NumberFieldDecrement, { slot: 'decrement', class: 'number-field__decrement-button', 'data-slot': 'number-field-decrement-button', ...attrs }, () => slots.default?.());
    },
});
const CompoundNumberField = Object.assign(NumberField, {
    Root: NumberFieldRoot,
    Group: NumberFieldGroup,
    Input: NumberFieldInputPart,
    IncrementButton: NumberFieldIncrementButton,
    DecrementButton: NumberFieldDecrementButton,
});
export { CompoundNumberField as NumberField, NumberFieldRoot, NumberFieldInputPart as NumberFieldInput, NumberFieldIncrementButton, NumberFieldDecrementButton, };
