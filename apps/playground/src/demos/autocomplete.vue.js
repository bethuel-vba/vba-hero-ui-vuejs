import { ref } from 'vue';
import { Autocomplete } from 'vba-heroui-vue';
export const meta = { title: 'Autocomplete', category: 'Collections' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const value = ref('');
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
        ...{ class: "w-72" },
    });
    const __VLS_0 = {}.Autocomplete;
    /** @type {[typeof __VLS_components.Autocomplete, typeof __VLS_components.Autocomplete, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.value),
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.value),
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    const __VLS_4 = ((__VLS_ctx.Autocomplete.Trigger));
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
        placeholder: "Search a fruit",
    }));
    const __VLS_6 = __VLS_5({
        placeholder: "Search a fruit",
    }, ...__VLS_functionalComponentArgsRest(__VLS_5));
    const __VLS_8 = ((__VLS_ctx.Autocomplete.Popover), (__VLS_ctx.Autocomplete.Popover));
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({}));
    const __VLS_10 = __VLS_9({}, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    const __VLS_12 = ((__VLS_ctx.Autocomplete.Item), (__VLS_ctx.Autocomplete.Item));
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        value: "apple",
    }));
    const __VLS_14 = __VLS_13({
        value: "apple",
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    var __VLS_15;
    const __VLS_16 = ((__VLS_ctx.Autocomplete.Item), (__VLS_ctx.Autocomplete.Item));
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        value: "banana",
    }));
    const __VLS_18 = __VLS_17({
        value: "banana",
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    var __VLS_19;
    const __VLS_20 = ((__VLS_ctx.Autocomplete.Item), (__VLS_ctx.Autocomplete.Item));
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        value: "cherry",
    }));
    const __VLS_22 = __VLS_21({
        value: "cherry",
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    __VLS_23.slots.default;
    var __VLS_23;
    const __VLS_24 = ((__VLS_ctx.Autocomplete.Item), (__VLS_ctx.Autocomplete.Item));
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        value: "grape",
    }));
    const __VLS_26 = __VLS_25({
        value: "grape",
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    __VLS_27.slots.default;
    var __VLS_27;
    const __VLS_28 = ((__VLS_ctx.Autocomplete.Item), (__VLS_ctx.Autocomplete.Item));
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        value: "orange",
    }));
    const __VLS_30 = __VLS_29({
        value: "orange",
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    __VLS_31.slots.default;
    var __VLS_31;
    var __VLS_11;
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "mt-2 text-sm text-muted" },
    });
    (__VLS_ctx.value || 'none');
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_32 = {}.Autocomplete;
    /** @type {[typeof __VLS_components.Autocomplete, typeof __VLS_components.Autocomplete, ]} */ ;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
        variant: "secondary",
        fullWidth: true,
    }));
    const __VLS_34 = __VLS_33({
        variant: "secondary",
        fullWidth: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_33));
    __VLS_35.slots.default;
    const __VLS_36 = ((__VLS_ctx.Autocomplete.Trigger));
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
        placeholder: "Pick a city",
        fullWidth: true,
    }));
    const __VLS_38 = __VLS_37({
        placeholder: "Pick a city",
        fullWidth: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    const __VLS_40 = ((__VLS_ctx.Autocomplete.Popover), (__VLS_ctx.Autocomplete.Popover));
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({}));
    const __VLS_42 = __VLS_41({}, ...__VLS_functionalComponentArgsRest(__VLS_41));
    __VLS_43.slots.default;
    const __VLS_44 = ((__VLS_ctx.Autocomplete.Item), (__VLS_ctx.Autocomplete.Item));
    // @ts-ignore
    const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
        value: "paris",
    }));
    const __VLS_46 = __VLS_45({
        value: "paris",
    }, ...__VLS_functionalComponentArgsRest(__VLS_45));
    __VLS_47.slots.default;
    var __VLS_47;
    const __VLS_48 = ((__VLS_ctx.Autocomplete.Item), (__VLS_ctx.Autocomplete.Item));
    // @ts-ignore
    const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
        value: "tokyo",
    }));
    const __VLS_50 = __VLS_49({
        value: "tokyo",
    }, ...__VLS_functionalComponentArgsRest(__VLS_49));
    __VLS_51.slots.default;
    var __VLS_51;
    const __VLS_52 = ((__VLS_ctx.Autocomplete.Item), (__VLS_ctx.Autocomplete.Item));
    // @ts-ignore
    const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
        value: "oslo",
    }));
    const __VLS_54 = __VLS_53({
        value: "oslo",
    }, ...__VLS_functionalComponentArgsRest(__VLS_53));
    __VLS_55.slots.default;
    var __VLS_55;
    var __VLS_43;
    var __VLS_35;
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-72']} */ ;
    /** @type {__VLS_StyleScopedClasses['mt-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                Autocomplete: Autocomplete,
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
