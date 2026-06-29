import { SwitchRoot, SwitchThumb } from 'reka-ui';
import { computed } from 'vue';
const props = withDefaults(defineProps(), { size: 'md', color: 'accent', disabled: false });
const emit = defineEmits();
const rootClass = computed(() => ['switch', props.size !== 'md' ? `switch--${props.size}` : '', props.color !== 'accent' ? `switch--${props.color}` : '', props.class].filter(Boolean).join(' '));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ size: 'md', color: 'accent', disabled: false });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.SwitchRoot;
/** @type {[typeof __VLS_components.SwitchRoot, typeof __VLS_components.SwitchRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:checked': {} },
    ...{ class: (__VLS_ctx.rootClass) },
    dataSlot: "switch",
    checked: (__VLS_ctx.modelValue),
    defaultChecked: (__VLS_ctx.defaultChecked),
    disabled: (__VLS_ctx.disabled),
    required: (__VLS_ctx.required),
    id: (__VLS_ctx.id),
    name: (__VLS_ctx.name),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:checked': {} },
    ...{ class: (__VLS_ctx.rootClass) },
    dataSlot: "switch",
    checked: (__VLS_ctx.modelValue),
    defaultChecked: (__VLS_ctx.defaultChecked),
    disabled: (__VLS_ctx.disabled),
    required: (__VLS_ctx.required),
    id: (__VLS_ctx.id),
    name: (__VLS_ctx.name),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:checked': (...[$event]) => {
        __VLS_ctx.emit('update:modelValue', $event);
    }
};
var __VLS_8 = {};
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "switch__control" },
    'data-slot': "switch-control",
});
const __VLS_9 = {}.SwitchThumb;
/** @type {[typeof __VLS_components.SwitchThumb, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    ...{ class: "switch__thumb" },
    dataSlot: "switch-thumb",
}));
const __VLS_11 = __VLS_10({
    ...{ class: "switch__thumb" },
    dataSlot: "switch-thumb",
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
if (__VLS_ctx.$slots.default) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "switch__label" },
        'data-slot': "switch-label",
    });
    var __VLS_13 = {};
}
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['switch__control']} */ ;
/** @type {__VLS_StyleScopedClasses['switch__thumb']} */ ;
/** @type {__VLS_StyleScopedClasses['switch__label']} */ ;
// @ts-ignore
var __VLS_14 = __VLS_13;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            SwitchRoot: SwitchRoot,
            SwitchThumb: SwitchThumb,
            emit: emit,
            rootClass: rootClass,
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
