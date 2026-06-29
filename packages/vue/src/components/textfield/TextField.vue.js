import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
import { textfieldVariants } from './textfield.styles';
const props = withDefaults(defineProps(), {
    fullWidth: false,
    invalid: false,
    disabled: false,
});
const rootClass = computed(() => cn(textfieldVariants({ fullWidth: props.fullWidth }), props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    fullWidth: false,
    invalid: false,
    disabled: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.rootClass) },
    'data-slot': "textfield",
    'data-invalid': (__VLS_ctx.invalid || undefined),
    'data-disabled': (__VLS_ctx.disabled || undefined),
});
var __VLS_0 = {};
// @ts-ignore
var __VLS_1 = __VLS_0;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            rootClass: rootClass,
        };
    },
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
