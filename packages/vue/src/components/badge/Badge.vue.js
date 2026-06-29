import { computed } from 'vue';
import { badgeVariants } from './badge.styles';
const props = withDefaults(defineProps(), {
    variant: 'primary',
    color: 'default',
    size: 'md',
});
const classes = computed(() => badgeVariants({ variant: props.variant, color: props.color, size: props.size, placement: props.placement, class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    variant: 'primary',
    color: 'default',
    size: 'md',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: (__VLS_ctx.classes) },
    'data-slot': "badge",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "badge__label" },
    'data-slot': "badge-label",
});
var __VLS_0 = {};
/** @type {__VLS_StyleScopedClasses['badge__label']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            classes: classes,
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
