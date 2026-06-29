import { SelectRoot, SelectTrigger, SelectValue, SelectPortal, SelectContent, SelectViewport, SelectItem, SelectItemText, SelectItemIndicator } from 'reka-ui';
const props = withDefaults(defineProps(), {
    size: 'md',
    variant: 'primary',
    placeholder: 'Select an option',
    disabled: false,
    fullWidth: false,
    options: () => [],
});
const emit = defineEmits();
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    size: 'md',
    variant: 'primary',
    placeholder: 'Select an option',
    disabled: false,
    fullWidth: false,
    options: () => [],
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.SelectRoot;
/** @type {[typeof __VLS_components.SelectRoot, typeof __VLS_components.SelectRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    disabled: (__VLS_ctx.disabled),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    disabled: (__VLS_ctx.disabled),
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
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: ([
            'select',
            __VLS_ctx.variant !== 'primary' ? `select--${__VLS_ctx.variant}` : '',
            __VLS_ctx.fullWidth ? 'select--full-width' : '',
            props.class,
        ]) },
    'data-slot': "select",
});
const __VLS_9 = {}.SelectTrigger;
/** @type {[typeof __VLS_components.SelectTrigger, typeof __VLS_components.SelectTrigger, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    ...{ class: (['select__trigger', __VLS_ctx.fullWidth ? 'select__trigger--full-width' : '']) },
    dataSlot: "select-trigger",
}));
const __VLS_11 = __VLS_10({
    ...{ class: (['select__trigger', __VLS_ctx.fullWidth ? 'select__trigger--full-width' : '']) },
    dataSlot: "select-trigger",
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
__VLS_12.slots.default;
const __VLS_13 = {}.SelectValue;
/** @type {[typeof __VLS_components.SelectValue, ]} */ ;
// @ts-ignore
const __VLS_14 = __VLS_asFunctionalComponent(__VLS_13, new __VLS_13({
    ...{ class: "select__value" },
    dataSlot: "select-value",
    placeholder: (__VLS_ctx.placeholder),
}));
const __VLS_15 = __VLS_14({
    ...{ class: "select__value" },
    dataSlot: "select-value",
    placeholder: (__VLS_ctx.placeholder),
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    ...{ class: "select__indicator" },
    'data-slot': "select-default-indicator",
    viewBox: "0 0 16 16",
    fill: "currentColor",
    'aria-hidden': "true",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
    'fill-rule': "evenodd",
    d: "M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z",
    'clip-rule': "evenodd",
});
var __VLS_12;
const __VLS_17 = {}.SelectPortal;
/** @type {[typeof __VLS_components.SelectPortal, typeof __VLS_components.SelectPortal, ]} */ ;
// @ts-ignore
const __VLS_18 = __VLS_asFunctionalComponent(__VLS_17, new __VLS_17({}));
const __VLS_19 = __VLS_18({}, ...__VLS_functionalComponentArgsRest(__VLS_18));
__VLS_20.slots.default;
const __VLS_21 = {}.SelectContent;
/** @type {[typeof __VLS_components.SelectContent, typeof __VLS_components.SelectContent, ]} */ ;
// @ts-ignore
const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
    ...{ class: "select__popover" },
    dataSlot: "select-popover",
    position: "popper",
    sideOffset: (4),
}));
const __VLS_23 = __VLS_22({
    ...{ class: "select__popover" },
    dataSlot: "select-popover",
    position: "popper",
    sideOffset: (4),
}, ...__VLS_functionalComponentArgsRest(__VLS_22));
__VLS_24.slots.default;
const __VLS_25 = {}.SelectViewport;
/** @type {[typeof __VLS_components.SelectViewport, typeof __VLS_components.SelectViewport, ]} */ ;
// @ts-ignore
const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({
    dataSlot: "list-box",
}));
const __VLS_27 = __VLS_26({
    dataSlot: "list-box",
}, ...__VLS_functionalComponentArgsRest(__VLS_26));
__VLS_28.slots.default;
var __VLS_29 = {};
for (const [option] of __VLS_getVForSourceType((__VLS_ctx.options))) {
    const __VLS_31 = {}.SelectItem;
    /** @type {[typeof __VLS_components.SelectItem, typeof __VLS_components.SelectItem, ]} */ ;
    // @ts-ignore
    const __VLS_32 = __VLS_asFunctionalComponent(__VLS_31, new __VLS_31({
        key: (option.value),
        value: (option.value),
        disabled: (option.disabled),
        ...{ class: "list-box-item list-box-item--default" },
        dataSlot: "list-box-item",
    }));
    const __VLS_33 = __VLS_32({
        key: (option.value),
        value: (option.value),
        disabled: (option.disabled),
        ...{ class: "list-box-item list-box-item--default" },
        dataSlot: "list-box-item",
    }, ...__VLS_functionalComponentArgsRest(__VLS_32));
    __VLS_34.slots.default;
    const __VLS_35 = {}.SelectItemText;
    /** @type {[typeof __VLS_components.SelectItemText, typeof __VLS_components.SelectItemText, ]} */ ;
    // @ts-ignore
    const __VLS_36 = __VLS_asFunctionalComponent(__VLS_35, new __VLS_35({}));
    const __VLS_37 = __VLS_36({}, ...__VLS_functionalComponentArgsRest(__VLS_36));
    __VLS_38.slots.default;
    (option.label);
    var __VLS_38;
    const __VLS_39 = {}.SelectItemIndicator;
    /** @type {[typeof __VLS_components.SelectItemIndicator, typeof __VLS_components.SelectItemIndicator, ]} */ ;
    // @ts-ignore
    const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
        ...{ class: "list-box-item__indicator" },
        dataSlot: "list-box-item-indicator",
    }));
    const __VLS_41 = __VLS_40({
        ...{ class: "list-box-item__indicator" },
        dataSlot: "list-box-item-indicator",
    }, ...__VLS_functionalComponentArgsRest(__VLS_40));
    __VLS_42.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        'data-slot': "list-box-item-indicator--checkmark",
        viewBox: "0 0 16 16",
        fill: "currentColor",
        ...{ class: "size-4" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
        'fill-rule': "evenodd",
        d: "M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z",
        'clip-rule': "evenodd",
    });
    var __VLS_42;
    var __VLS_34;
}
var __VLS_28;
var __VLS_24;
var __VLS_20;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['select__value']} */ ;
/** @type {__VLS_StyleScopedClasses['select__indicator']} */ ;
/** @type {__VLS_StyleScopedClasses['select__popover']} */ ;
/** @type {__VLS_StyleScopedClasses['list-box-item']} */ ;
/** @type {__VLS_StyleScopedClasses['list-box-item--default']} */ ;
/** @type {__VLS_StyleScopedClasses['list-box-item__indicator']} */ ;
/** @type {__VLS_StyleScopedClasses['size-4']} */ ;
// @ts-ignore
var __VLS_30 = __VLS_29;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            SelectRoot: SelectRoot,
            SelectTrigger: SelectTrigger,
            SelectValue: SelectValue,
            SelectPortal: SelectPortal,
            SelectContent: SelectContent,
            SelectViewport: SelectViewport,
            SelectItem: SelectItem,
            SelectItemText: SelectItemText,
            SelectItemIndicator: SelectItemIndicator,
            emit: emit,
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
