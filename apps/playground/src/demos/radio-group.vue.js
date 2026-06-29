import { ref } from 'vue';
import { Radio, RadioItem, Label } from 'vba-heroui-vue';
export const meta = { title: 'Radio Group', category: 'Forms' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const vertical = ref('a');
    const horizontal = ref('1');
    debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
    const __VLS_ctx = {};
    let __VLS_components;
    let __VLS_directives;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "space-y-8" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_0 = {}.Radio;
    /** @type {[typeof __VLS_components.Radio, typeof __VLS_components.Radio, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.vertical),
        orientation: "vertical",
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.vertical),
        orientation: "vertical",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    const __VLS_4 = {}.Label;
    /** @type {[typeof __VLS_components.Label, typeof __VLS_components.Label, ]} */ ;
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({}));
    const __VLS_6 = __VLS_5({}, ...__VLS_functionalComponentArgsRest(__VLS_5));
    __VLS_7.slots.default;
    var __VLS_7;
    const __VLS_8 = {}.RadioItem;
    /** @type {[typeof __VLS_components.RadioItem, typeof __VLS_components.RadioItem, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        value: "a",
    }));
    const __VLS_10 = __VLS_9({
        value: "a",
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_11.slots;
    }
    var __VLS_11;
    const __VLS_12 = {}.RadioItem;
    /** @type {[typeof __VLS_components.RadioItem, typeof __VLS_components.RadioItem, ]} */ ;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        value: "b",
    }));
    const __VLS_14 = __VLS_13({
        value: "b",
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_15.slots;
    }
    var __VLS_15;
    const __VLS_16 = {}.RadioItem;
    /** @type {[typeof __VLS_components.RadioItem, typeof __VLS_components.RadioItem, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        value: "c",
    }));
    const __VLS_18 = __VLS_17({
        value: "c",
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_19.slots;
    }
    var __VLS_19;
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "mt-3 text-sm text-muted" },
    });
    (__VLS_ctx.vertical);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_20 = {}.Radio;
    /** @type {[typeof __VLS_components.Radio, typeof __VLS_components.Radio, ]} */ ;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        modelValue: (__VLS_ctx.horizontal),
        orientation: "horizontal",
    }));
    const __VLS_22 = __VLS_21({
        modelValue: (__VLS_ctx.horizontal),
        orientation: "horizontal",
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    __VLS_23.slots.default;
    const __VLS_24 = {}.RadioItem;
    /** @type {[typeof __VLS_components.RadioItem, typeof __VLS_components.RadioItem, ]} */ ;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        value: "1",
    }));
    const __VLS_26 = __VLS_25({
        value: "1",
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    __VLS_27.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_27.slots;
    }
    var __VLS_27;
    const __VLS_28 = {}.RadioItem;
    /** @type {[typeof __VLS_components.RadioItem, typeof __VLS_components.RadioItem, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        value: "2",
    }));
    const __VLS_30 = __VLS_29({
        value: "2",
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    __VLS_31.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_31.slots;
    }
    var __VLS_31;
    const __VLS_32 = {}.RadioItem;
    /** @type {[typeof __VLS_components.RadioItem, typeof __VLS_components.RadioItem, ]} */ ;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
        value: "3",
    }));
    const __VLS_34 = __VLS_33({
        value: "3",
    }, ...__VLS_functionalComponentArgsRest(__VLS_33));
    __VLS_35.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_35.slots;
    }
    var __VLS_35;
    var __VLS_23;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "mt-3 text-sm text-muted" },
    });
    (__VLS_ctx.horizontal);
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mt-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mt-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                Radio: Radio,
                RadioItem: RadioItem,
                Label: Label,
                vertical: vertical,
                horizontal: horizontal,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
