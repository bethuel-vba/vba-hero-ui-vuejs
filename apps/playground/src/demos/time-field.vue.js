import { ref } from 'vue';
import { TimeField } from 'vba-heroui-vue';
import { Time } from '@internationalized/date';
export const meta = { title: 'Time Field', category: 'Date & Time' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const value = ref(new Time(11, 30));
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
    const __VLS_0 = {}.TimeField;
    /** @type {[typeof __VLS_components.TimeField, typeof __VLS_components.TimeField, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.value),
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_3.slots;
        const [{ segments }] = __VLS_getSlotParams(__VLS_thisSlot);
        for (const [segment] of __VLS_getVForSourceType((segments))) {
            const __VLS_4 = ((__VLS_ctx.TimeField.Input), (__VLS_ctx.TimeField.Input));
            // @ts-ignore
            const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
                key: (segment.part),
                part: (segment.part),
            }));
            const __VLS_6 = __VLS_5({
                key: (segment.part),
                part: (segment.part),
            }, ...__VLS_functionalComponentArgsRest(__VLS_5));
            __VLS_7.slots.default;
            (segment.value);
            var __VLS_7;
        }
    }
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_8 = {}.TimeField;
    /** @type {[typeof __VLS_components.TimeField, typeof __VLS_components.TimeField, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        hourCycle: (24),
        defaultValue: (__VLS_ctx.value),
    }));
    const __VLS_10 = __VLS_9({
        hourCycle: (24),
        defaultValue: (__VLS_ctx.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_11.slots;
        const [{ segments }] = __VLS_getSlotParams(__VLS_thisSlot);
        for (const [segment] of __VLS_getVForSourceType((segments))) {
            const __VLS_12 = ((__VLS_ctx.TimeField.Input), (__VLS_ctx.TimeField.Input));
            // @ts-ignore
            const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
                key: (segment.part),
                part: (segment.part),
            }));
            const __VLS_14 = __VLS_13({
                key: (segment.part),
                part: (segment.part),
            }, ...__VLS_functionalComponentArgsRest(__VLS_13));
            __VLS_15.slots.default;
            (segment.value);
            var __VLS_15;
        }
    }
    var __VLS_11;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_16 = {}.TimeField;
    /** @type {[typeof __VLS_components.TimeField, typeof __VLS_components.TimeField, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        granularity: "second",
        defaultValue: (__VLS_ctx.value),
    }));
    const __VLS_18 = __VLS_17({
        granularity: "second",
        defaultValue: (__VLS_ctx.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    {
        const { default: __VLS_thisSlot } = __VLS_19.slots;
        const [{ segments }] = __VLS_getSlotParams(__VLS_thisSlot);
        for (const [segment] of __VLS_getVForSourceType((segments))) {
            const __VLS_20 = ((__VLS_ctx.TimeField.Input), (__VLS_ctx.TimeField.Input));
            // @ts-ignore
            const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
                key: (segment.part),
                part: (segment.part),
            }));
            const __VLS_22 = __VLS_21({
                key: (segment.part),
                part: (segment.part),
            }, ...__VLS_functionalComponentArgsRest(__VLS_21));
            __VLS_23.slots.default;
            (segment.value);
            var __VLS_23;
        }
    }
    var __VLS_19;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    (__VLS_ctx.value?.toString() ?? '—');
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                TimeField: TimeField,
                value: value,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
