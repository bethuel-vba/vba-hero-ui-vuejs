import { ref } from 'vue';
import { CheckboxGroup, Checkbox, Label } from 'vba-heroui-vue';
export const meta = { title: 'Checkbox Group', category: 'Forms' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const selected = ref(['react']);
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
    const __VLS_0 = {}.CheckboxGroup;
    /** @type {[typeof __VLS_components.CheckboxGroup, typeof __VLS_components.CheckboxGroup, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.selected),
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.selected),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    const __VLS_4 = {}.Label;
    /** @type {[typeof __VLS_components.Label, typeof __VLS_components.Label, ]} */ ;
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({}));
    const __VLS_6 = __VLS_5({}, ...__VLS_functionalComponentArgsRest(__VLS_5));
    __VLS_7.slots.default;
    var __VLS_7;
    const __VLS_8 = {}.Checkbox;
    /** @type {[typeof __VLS_components.Checkbox, typeof __VLS_components.Checkbox, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        value: "react",
    }));
    const __VLS_10 = __VLS_9({
        value: "react",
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
        value: "vue",
    }));
    const __VLS_14 = __VLS_13({
        value: "vue",
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_15.slots;
    }
    var __VLS_15;
    const __VLS_16 = {}.Checkbox;
    /** @type {[typeof __VLS_components.Checkbox, typeof __VLS_components.Checkbox, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        value: "svelte",
    }));
    const __VLS_18 = __VLS_17({
        value: "svelte",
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
        value: "angular",
        disabled: true,
    }));
    const __VLS_22 = __VLS_21({
        value: "angular",
        disabled: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    __VLS_23.slots.default;
    {
        const { label: __VLS_thisSlot } = __VLS_23.slots;
    }
    var __VLS_23;
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "mt-3 text-sm text-muted" },
    });
    (__VLS_ctx.selected.join(', ') || 'none');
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
                CheckboxGroup: CheckboxGroup,
                Checkbox: Checkbox,
                Label: Label,
                selected: selected,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
