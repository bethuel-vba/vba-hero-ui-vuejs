import { computed } from 'vue';
import { chipVariants } from './chip.styles';
const props = withDefaults(defineProps(), {
    variant: 'secondary',
    color: 'default',
    size: 'md',
});
const classes = computed(() => chipVariants({ variant: props.variant, color: props.color, size: props.size, class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    variant: 'secondary',
    color: 'default',
    size: 'md',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: (__VLS_ctx.classes) },
    'data-slot': "chip",
});
var __VLS_0 = {};
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "chip__label" },
    'data-slot': "chip-label",
});
var __VLS_2 = {};
var __VLS_4 = {};
/** @type {__VLS_StyleScopedClasses['chip__label']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0, __VLS_3 = __VLS_2, __VLS_5 = __VLS_4;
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
