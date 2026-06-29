import { cn } from '@heroui-vue/core';
import { dateInputGroupVariants } from './date-input-group.styles';
const props = withDefaults(defineProps(), {
    variant: 'primary',
    fullWidth: false,
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    variant: 'primary',
    fullWidth: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.cn(__VLS_ctx.dateInputGroupVariants({ variant: props.variant, fullWidth: props.fullWidth }), props.class)) },
    role: "group",
    'data-slot': "date-input-group",
    'data-invalid': (props.invalid ? 'true' : undefined),
    'data-disabled': (props.disabled ? 'true' : undefined),
});
var __VLS_0 = {};
// @ts-ignore
var __VLS_1 = __VLS_0;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            cn: cn,
            dateInputGroupVariants: dateInputGroupVariants,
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
