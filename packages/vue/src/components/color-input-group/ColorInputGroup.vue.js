import { computed, provide } from 'vue';
import { colorInputGroupVariants } from './color-input-group.styles';
import { COLOR_INPUT_GROUP_SLOTS } from './context';
defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps(), { variant: 'primary' });
const slots = computed(() => colorInputGroupVariants({ variant: props.variant, fullWidth: props.fullWidth }));
provide(COLOR_INPUT_GROUP_SLOTS, slots);
const baseClass = computed(() => slots.value.base({ class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ variant: 'primary' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.baseClass) },
    'data-slot': "color-input-group",
    role: "group",
});
var __VLS_0 = {};
// @ts-ignore
var __VLS_1 = __VLS_0;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            baseClass: baseClass,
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
