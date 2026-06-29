import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
import { switchGroupVariants } from './switch-group.styles';
const props = withDefaults(defineProps(), { orientation: 'vertical' });
const rootClass = computed(() => cn(switchGroupVariants({ orientation: props.orientation }), props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ orientation: 'vertical' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.rootClass) },
    'data-slot': "switch-group",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "switch-group__items" },
});
var __VLS_0 = {};
/** @type {__VLS_StyleScopedClasses['switch-group__items']} */ ;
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
