import { computed } from 'vue';
import { buttonGroupVariants } from './button-group.styles';
const props = withDefaults(defineProps(), { orientation: 'horizontal' });
const classes = computed(() => buttonGroupVariants({ orientation: props.orientation, fullWidth: props.fullWidth, class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ orientation: 'horizontal' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    role: "group",
    'data-slot': "button-group",
    ...{ class: (__VLS_ctx.classes) },
    'aria-disabled': (__VLS_ctx.isDisabled || undefined),
    'data-orientation': (__VLS_ctx.orientation),
});
var __VLS_0 = {};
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
