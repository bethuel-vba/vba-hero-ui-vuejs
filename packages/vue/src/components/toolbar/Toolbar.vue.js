import { computed } from 'vue';
import { ToolbarRoot } from 'reka-ui';
import { toolbarVariants } from './toolbar.styles';
const props = withDefaults(defineProps(), { orientation: 'horizontal' });
const classes = computed(() => toolbarVariants({
    orientation: props.orientation,
    isAttached: props.isAttached,
    class: props.class,
}));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ orientation: 'horizontal' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ToolbarRoot;
/** @type {[typeof __VLS_components.ToolbarRoot, typeof __VLS_components.ToolbarRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: "toolbar",
    orientation: (__VLS_ctx.orientation),
}));
const __VLS_2 = __VLS_1({
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: "toolbar",
    orientation: (__VLS_ctx.orientation),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
var __VLS_5 = {};
var __VLS_3;
// @ts-ignore
var __VLS_6 = __VLS_5;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ToolbarRoot: ToolbarRoot,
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
