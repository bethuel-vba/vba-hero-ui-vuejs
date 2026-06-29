import { ColorFieldRoot } from 'reka-ui';
import { computed } from 'vue';
import { colorFieldVariants } from './color-field.styles';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const emit = defineEmits();
const baseClass = computed(() => colorFieldVariants({ fullWidth: props.fullWidth, class: props.class }));
/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state. Omitting them
 * keeps it cleanly uncontrolled.
 */
const rootProps = computed(() => {
    const p = {};
    const keys = ['modelValue', 'defaultValue', 'colorSpace', 'channel', 'placeholder', 'disabled', 'readonly', 'disableWheelChange', 'locale', 'step', 'required'];
    for (const k of keys) {
        const v = props[k];
        if (v !== undefined && v !== null)
            p[k] = v;
    }
    return p;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ColorFieldRoot;
/** @type {[typeof __VLS_components.ColorFieldRoot, typeof __VLS_components.ColorFieldRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:color': {} },
    ...{ class: (__VLS_ctx.baseClass) },
    dataSlot: "color-field",
    dataRequired: (__VLS_ctx.required ? 'true' : undefined),
    ...({ ...__VLS_ctx.rootProps, ...__VLS_ctx.$attrs }),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:color': {} },
    ...{ class: (__VLS_ctx.baseClass) },
    dataSlot: "color-field",
    dataRequired: (__VLS_ctx.required ? 'true' : undefined),
    ...({ ...__VLS_ctx.rootProps, ...__VLS_ctx.$attrs }),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:modelValue': (...[$event]) => {
        __VLS_ctx.emit('update:modelValue', $event);
    }
};
const __VLS_8 = {
    'onUpdate:color': (...[$event]) => {
        __VLS_ctx.emit('update:color', $event);
    }
};
var __VLS_9 = {};
__VLS_3.slots.default;
var __VLS_10 = {};
var __VLS_3;
// @ts-ignore
var __VLS_11 = __VLS_10;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ColorFieldRoot: ColorFieldRoot,
            emit: emit,
            baseClass: baseClass,
            rootProps: rootProps,
        };
    },
    __typeEmits: {},
    __typeProps: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
