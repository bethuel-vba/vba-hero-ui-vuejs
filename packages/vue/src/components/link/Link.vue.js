const props = withDefaults(defineProps(), { disabled: false, external: false });
const resolvedRel = props.external ? 'noopener noreferrer' : props.rel;
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ disabled: false, external: false });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.a, __VLS_intrinsicElements.a)({
    ...{ class: (['link', props.class]) },
    href: (__VLS_ctx.disabled ? undefined : __VLS_ctx.href),
    target: (__VLS_ctx.external ? '_blank' : __VLS_ctx.target),
    rel: (__VLS_ctx.resolvedRel),
    'aria-disabled': (__VLS_ctx.disabled || undefined),
});
var __VLS_0 = {};
// @ts-ignore
var __VLS_1 = __VLS_0;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            resolvedRel: resolvedRel,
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
