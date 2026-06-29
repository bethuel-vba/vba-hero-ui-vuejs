import { ref } from 'vue';
import { Radio, RadioItem, Label } from 'vba-heroui-vue';
export const meta = { title: 'Radio', category: 'Forms' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const plan = ref('premium');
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
        modelValue: (__VLS_ctx.plan),
        name: "plan",
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.plan),
        name: "plan",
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
        value: "basic",
    }));
    const __VLS_10 = __VLS_9({
        value: "basic",
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_11.slots;
    }
    {
        const { description: __VLS_thisSlot } = __VLS_11.slots;
    }
    var __VLS_11;
    const __VLS_12 = {}.RadioItem;
    /** @type {[typeof __VLS_components.RadioItem, typeof __VLS_components.RadioItem, ]} */ ;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        value: "premium",
    }));
    const __VLS_14 = __VLS_13({
        value: "premium",
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_15.slots;
    }
    {
        const { description: __VLS_thisSlot } = __VLS_15.slots;
    }
    var __VLS_15;
    const __VLS_16 = {}.RadioItem;
    /** @type {[typeof __VLS_components.RadioItem, typeof __VLS_components.RadioItem, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        value: "business",
        disabled: true,
    }));
    const __VLS_18 = __VLS_17({
        value: "business",
        disabled: true,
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
    (__VLS_ctx.plan);
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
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
                plan: plan,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
