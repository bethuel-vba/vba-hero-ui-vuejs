import { ref } from 'vue';
import { Checkbox } from 'vba-heroui-vue';
export const meta = { title: 'Checkbox', category: 'Forms' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const checked = ref(true);
    const indeterminate = ref('indeterminate');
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
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "flex flex-wrap items-center gap-6" },
    });
    const __VLS_0 = {}.Checkbox;
    /** @type {[typeof __VLS_components.Checkbox, typeof __VLS_components.Checkbox, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.checked),
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.checked),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_3.slots;
    }
    var __VLS_3;
    const __VLS_4 = {}.Checkbox;
    /** @type {[typeof __VLS_components.Checkbox, typeof __VLS_components.Checkbox, ]} */ ;
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
        modelValue: (false),
    }));
    const __VLS_6 = __VLS_5({
        modelValue: (false),
    }, ...__VLS_functionalComponentArgsRest(__VLS_5));
    __VLS_7.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_7.slots;
    }
    var __VLS_7;
    const __VLS_8 = {}.Checkbox;
    /** @type {[typeof __VLS_components.Checkbox, typeof __VLS_components.Checkbox, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        modelValue: (__VLS_ctx.indeterminate),
    }));
    const __VLS_10 = __VLS_9({
        modelValue: (__VLS_ctx.indeterminate),
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_11.slots;
    }
    var __VLS_11;
    const __VLS_12 = {}.Checkbox;
    /** @type {[typeof __VLS_components.Checkbox, typeof __VLS_components.Checkbox, ]} */ ;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        modelValue: (true),
        disabled: true,
    }));
    const __VLS_14 = __VLS_13({
        modelValue: (true),
        disabled: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_15.slots;
    }
    var __VLS_15;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "mt-3 text-sm text-muted" },
    });
    (__VLS_ctx.checked);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "flex flex-wrap items-center gap-6" },
    });
    const __VLS_16 = {}.Checkbox;
    /** @type {[typeof __VLS_components.Checkbox, typeof __VLS_components.Checkbox, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        modelValue: (true),
        variant: "primary",
    }));
    const __VLS_18 = __VLS_17({
        modelValue: (true),
        variant: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_19.slots;
    }
    var __VLS_19;
    const __VLS_20 = {}.Checkbox;
    /** @type {[typeof __VLS_components.Checkbox, typeof __VLS_components.Checkbox, ]} */ ;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        modelValue: (true),
        variant: "secondary",
    }));
    const __VLS_22 = __VLS_21({
        modelValue: (true),
        variant: "secondary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    __VLS_23.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_23.slots;
    }
    var __VLS_23;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_24 = {}.Checkbox;
    /** @type {[typeof __VLS_components.Checkbox, typeof __VLS_components.Checkbox, ]} */ ;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        modelValue: (__VLS_ctx.checked),
    }));
    const __VLS_26 = __VLS_25({
        modelValue: (__VLS_ctx.checked),
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    __VLS_27.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_27.slots;
    }
    {
        const { description: __VLS_thisSlot } = __VLS_27.slots;
    }
    var __VLS_27;
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-wrap']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
    /** @type {__VLS_StyleScopedClasses['mt-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex-wrap']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-6']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                Checkbox: Checkbox,
                checked: checked,
                indeterminate: indeterminate,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
