import { computed } from 'vue';
import { tv } from '@heroui-vue/core';
const textareaVariants = tv({
    base: 'textarea',
    variants: {
        variant: { primary: 'textarea--primary', secondary: 'textarea--secondary' },
        fullWidth: { true: 'textarea--full-width' },
    },
    defaultVariants: { variant: 'primary', fullWidth: false },
});
const props = withDefaults(defineProps(), { variant: 'primary', rows: 4, fullWidth: false, disabled: false, readonly: false, invalid: false });
const emit = defineEmits();
const classes = computed(() => textareaVariants({ variant: props.variant, fullWidth: props.fullWidth, class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ variant: 'primary', rows: 4, fullWidth: false, disabled: false, readonly: false, invalid: false });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.textarea)({
    ...{ onInput: (...[$event]) => {
            __VLS_ctx.emit('update:modelValue', $event.target.value);
        } },
    ...{ class: (__VLS_ctx.classes) },
    'data-slot': "textarea",
    value: (__VLS_ctx.modelValue),
    placeholder: (__VLS_ctx.placeholder),
    disabled: (__VLS_ctx.disabled),
    readonly: (__VLS_ctx.readonly),
    rows: (__VLS_ctx.rows),
    id: (__VLS_ctx.id),
    name: (__VLS_ctx.name),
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
