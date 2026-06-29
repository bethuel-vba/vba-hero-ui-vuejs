import { computed } from 'vue';
import { ToggleGroupRoot } from 'reka-ui';
import { toggleButtonGroupVariants } from './toggle-button-group.styles';
const props = withDefaults(defineProps(), {
    type: 'single',
    orientation: 'horizontal',
    isDetached: false,
});
const emit = defineEmits();
const classes = computed(() => toggleButtonGroupVariants({
    orientation: props.orientation,
    fullWidth: props.fullWidth,
    isDetached: props.isDetached,
    class: props.class,
}));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    type: 'single',
    orientation: 'horizontal',
    isDetached: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ToggleGroupRoot;
/** @type {[typeof __VLS_components.ToggleGroupRoot, typeof __VLS_components.ToggleGroupRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: "toggle-button-group",
    type: __VLS_ctx.type,
    modelValue: __VLS_ctx.modelValue,
    defaultValue: __VLS_ctx.defaultValue,
    orientation: (__VLS_ctx.orientation),
    disabled: (__VLS_ctx.isDisabled),
    dataOrientation: (__VLS_ctx.orientation),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: "toggle-button-group",
    type: __VLS_ctx.type,
    modelValue: __VLS_ctx.modelValue,
    defaultValue: __VLS_ctx.defaultValue,
    orientation: (__VLS_ctx.orientation),
    disabled: (__VLS_ctx.isDisabled),
    dataOrientation: (__VLS_ctx.orientation),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:modelValue': (...[$event]) => {
        __VLS_ctx.emit('update:modelValue', $event);
    }
};
var __VLS_8 = {};
__VLS_3.slots.default;
var __VLS_9 = {};
var __VLS_3;
// @ts-ignore
var __VLS_10 = __VLS_9;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ToggleGroupRoot: ToggleGroupRoot,
            emit: emit,
            classes: classes,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
