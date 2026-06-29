import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
import { inputGroupVariants } from './input-group.styles';
const props = withDefaults(defineProps(), {
    variant: 'primary',
    fullWidth: false,
    invalid: false,
    disabled: false,
});
const rootClass = computed(() => cn(inputGroupVariants({ variant: props.variant, fullWidth: props.fullWidth }), props.class));
function onClick(e) {
    const el = e.currentTarget;
    const target = e.target;
    const input = el.querySelector('input, textarea');
    if (input && target !== input && !input.contains(target))
        input.focus();
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    variant: 'primary',
    fullWidth: false,
    invalid: false,
    disabled: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ onClick: (__VLS_ctx.onClick) },
    ...{ class: (__VLS_ctx.rootClass) },
    'data-slot': "input-group",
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
            onClick: onClick,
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
