import { ColorAreaRoot, ColorAreaArea, colorToString } from 'reka-ui';
import { computed, provide, ref } from 'vue';
import { colorAreaVariants } from './color-area.styles';
import { COLOR_AREA_THUMB_COLOR } from './context';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const emit = defineEmits();
const currentColor = ref();
provide(COLOR_AREA_THUMB_COLOR, currentColor);
function onUpdateColor(value) {
    currentColor.value = colorToString(value, 'rgb');
    emit('update:color', value);
}
const slots = computed(() => colorAreaVariants({ showDots: props.showDots }));
const baseClass = computed(() => slots.value.base({ class: props.class }));
/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state. Omitting them
 * keeps it cleanly uncontrolled.
 */
const rootProps = computed(() => {
    const p = {};
    const keys = ['modelValue', 'defaultValue', 'colorSpace', 'xChannel', 'yChannel', 'disabled', 'xName', 'yName'];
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
const __VLS_0 = {}.ColorAreaRoot;
/** @type {[typeof __VLS_components.ColorAreaRoot, typeof __VLS_components.ColorAreaRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:color': {} },
    ...{ 'onChange': {} },
    ...{ 'onChangeEnd': {} },
    ...(__VLS_ctx.rootProps),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onUpdate:color': {} },
    ...{ 'onChange': {} },
    ...{ 'onChangeEnd': {} },
    ...(__VLS_ctx.rootProps),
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
    'onUpdate:color': (__VLS_ctx.onUpdateColor)
};
const __VLS_9 = {
    onChange: (...[$event]) => {
        __VLS_ctx.emit('change', $event);
    }
};
const __VLS_10 = {
    onChangeEnd: (...[$event]) => {
        __VLS_ctx.emit('changeEnd', $event);
    }
};
var __VLS_11 = {};
__VLS_3.slots.default;
{
    const { default: __VLS_thisSlot } = __VLS_3.slots;
    const [{ style }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_12 = {}.ColorAreaArea;
    /** @type {[typeof __VLS_components.ColorAreaArea, typeof __VLS_components.ColorAreaArea, ]} */ ;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        ...{ class: (__VLS_ctx.baseClass) },
        dataSlot: "color-area",
        ...{ style: ({ '--color-area-background': style?.background, background: 'var(--color-area-background)' }) },
    }));
    const __VLS_14 = __VLS_13({
        ...{ class: (__VLS_ctx.baseClass) },
        dataSlot: "color-area",
        ...{ style: ({ '--color-area-background': style?.background, background: 'var(--color-area-background)' }) },
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    var __VLS_16 = {};
    var __VLS_15;
}
var __VLS_3;
// @ts-ignore
var __VLS_17 = __VLS_16;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ColorAreaRoot: ColorAreaRoot,
            ColorAreaArea: ColorAreaArea,
            emit: emit,
            onUpdateColor: onUpdateColor,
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
