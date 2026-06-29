import { computed } from 'vue';
import { Label as LabelPrimitive } from 'reka-ui';
import { labelVariants } from './label.styles';
const props = defineProps();
const classes = computed(() => labelVariants({
    isRequired: props.isRequired,
    isDisabled: props.isDisabled,
    isInvalid: props.isInvalid,
    class: props.class,
}));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.LabelPrimitive;
/** @type {[typeof __VLS_components.LabelPrimitive, typeof __VLS_components.LabelPrimitive, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: (__VLS_ctx.classes) },
    for: (props.for),
    dataSlot: "label",
}));
const __VLS_2 = __VLS_1({
    ...{ class: (__VLS_ctx.classes) },
    for: (props.for),
    dataSlot: "label",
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
            LabelPrimitive: LabelPrimitive,
            classes: classes,
        };
    },
    __typeProps: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
