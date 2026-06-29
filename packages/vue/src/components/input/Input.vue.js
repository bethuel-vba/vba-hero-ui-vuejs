import { computed } from 'vue';
import { tv } from '@heroui-vue/core';
const inputVariants = tv({
    base: 'input',
    variants: {
        variant: { primary: 'input--primary', secondary: 'input--secondary' },
        fullWidth: { true: 'input--full-width' },
    },
    defaultVariants: { variant: 'primary', fullWidth: false },
});
const props = withDefaults(defineProps(), {
    type: 'text',
    variant: 'primary',
    fullWidth: false,
    disabled: false,
    readonly: false,
    invalid: false,
});
const emit = defineEmits();
const classes = computed(() => inputVariants({ variant: props.variant, fullWidth: props.fullWidth, class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    type: 'text',
    variant: 'primary',
    fullWidth: false,
    disabled: false,
    readonly: false,
    invalid: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
    ...{ onInput: (...[$event]) => {
            __VLS_ctx.emit('update:modelValue', $event.target.value);
        } },
    ...{ onChange: (...[$event]) => {
            __VLS_ctx.emit('change', $event);
        } },
    ...{ onBlur: (...[$event]) => {
            __VLS_ctx.emit('blur', $event);
        } },
    ...{ onFocus: (...[$event]) => {
            __VLS_ctx.emit('focus', $event);
        } },
    ...{ class: (__VLS_ctx.classes) },
    'data-slot': "input",
    type: (__VLS_ctx.type),
    value: (__VLS_ctx.modelValue),
    placeholder: (__VLS_ctx.placeholder),
    disabled: (__VLS_ctx.disabled),
    readonly: (__VLS_ctx.readonly),
    id: (__VLS_ctx.id),
    name: (__VLS_ctx.name),
    autocomplete: (__VLS_ctx.autocomplete),
    'data-invalid': (__VLS_ctx.invalid || undefined),
});
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            emit: emit,
            classes: classes,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
; /* PartiallyEnd: #4569/main.vue */
