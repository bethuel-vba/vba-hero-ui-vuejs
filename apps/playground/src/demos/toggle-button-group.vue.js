import { ref } from 'vue';
import { ToggleButtonGroup, ToggleButtonGroupItem } from 'vba-heroui-vue';
export const meta = { title: 'Toggle Button Group', category: 'Buttons' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const align = ref('left');
    const formats = ref(['bold']);
    const view = ref('grid');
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
    const __VLS_0 = {}.ToggleButtonGroup;
    /** @type {[typeof __VLS_components.ToggleButtonGroup, typeof __VLS_components.ToggleButtonGroup, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        modelValue: (__VLS_ctx.align),
        type: "single",
    }));
    const __VLS_2 = __VLS_1({
        modelValue: (__VLS_ctx.align),
        type: "single",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    const __VLS_4 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
        value: "left",
    }));
    const __VLS_6 = __VLS_5({
        value: "left",
    }, ...__VLS_functionalComponentArgsRest(__VLS_5));
    __VLS_7.slots.default;
    var __VLS_7;
    const __VLS_8 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        value: "center",
    }));
    const __VLS_10 = __VLS_9({
        value: "center",
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    var __VLS_11;
    const __VLS_12 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        value: "right",
    }));
    const __VLS_14 = __VLS_13({
        value: "right",
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    var __VLS_15;
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "mt-2 text-sm text-muted" },
    });
    (__VLS_ctx.align);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_16 = {}.ToggleButtonGroup;
    /** @type {[typeof __VLS_components.ToggleButtonGroup, typeof __VLS_components.ToggleButtonGroup, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        modelValue: (__VLS_ctx.formats),
        type: "multiple",
    }));
    const __VLS_18 = __VLS_17({
        modelValue: (__VLS_ctx.formats),
        type: "multiple",
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    const __VLS_20 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        value: "bold",
    }));
    const __VLS_22 = __VLS_21({
        value: "bold",
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    __VLS_23.slots.default;
    var __VLS_23;
    const __VLS_24 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        value: "italic",
    }));
    const __VLS_26 = __VLS_25({
        value: "italic",
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    __VLS_27.slots.default;
    var __VLS_27;
    const __VLS_28 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        value: "underline",
    }));
    const __VLS_30 = __VLS_29({
        value: "underline",
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    __VLS_31.slots.default;
    var __VLS_31;
    var __VLS_19;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "mt-2 text-sm text-muted" },
    });
    (__VLS_ctx.formats.join(', ') || 'none');
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_32 = {}.ToggleButtonGroup;
    /** @type {[typeof __VLS_components.ToggleButtonGroup, typeof __VLS_components.ToggleButtonGroup, ]} */ ;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
        modelValue: (__VLS_ctx.view),
        type: "single",
        orientation: "vertical",
    }));
    const __VLS_34 = __VLS_33({
        modelValue: (__VLS_ctx.view),
        type: "single",
        orientation: "vertical",
    }, ...__VLS_functionalComponentArgsRest(__VLS_33));
    __VLS_35.slots.default;
    const __VLS_36 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
        value: "grid",
    }));
    const __VLS_38 = __VLS_37({
        value: "grid",
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    __VLS_39.slots.default;
    var __VLS_39;
    const __VLS_40 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
        value: "list",
    }));
    const __VLS_42 = __VLS_41({
        value: "list",
    }, ...__VLS_functionalComponentArgsRest(__VLS_41));
    __VLS_43.slots.default;
    var __VLS_43;
    var __VLS_35;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_44 = {}.ToggleButtonGroup;
    /** @type {[typeof __VLS_components.ToggleButtonGroup, typeof __VLS_components.ToggleButtonGroup, ]} */ ;
    // @ts-ignore
    const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
        type: "single",
        isDetached: true,
        defaultValue: ('day'),
    }));
    const __VLS_46 = __VLS_45({
        type: "single",
        isDetached: true,
        defaultValue: ('day'),
    }, ...__VLS_functionalComponentArgsRest(__VLS_45));
    __VLS_47.slots.default;
    const __VLS_48 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
        value: "day",
    }));
    const __VLS_50 = __VLS_49({
        value: "day",
    }, ...__VLS_functionalComponentArgsRest(__VLS_49));
    __VLS_51.slots.default;
    var __VLS_51;
    const __VLS_52 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
        value: "week",
    }));
    const __VLS_54 = __VLS_53({
        value: "week",
    }, ...__VLS_functionalComponentArgsRest(__VLS_53));
    __VLS_55.slots.default;
    var __VLS_55;
    const __VLS_56 = {}.ToggleButtonGroupItem;
    /** @type {[typeof __VLS_components.ToggleButtonGroupItem, typeof __VLS_components.ToggleButtonGroupItem, ]} */ ;
    // @ts-ignore
    const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
        value: "month",
    }));
    const __VLS_58 = __VLS_57({
        value: "month",
    }, ...__VLS_functionalComponentArgsRest(__VLS_57));
    __VLS_59.slots.default;
    var __VLS_59;
    var __VLS_47;
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mt-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mt-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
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
                ToggleButtonGroup: ToggleButtonGroup,
                ToggleButtonGroupItem: ToggleButtonGroupItem,
                align: align,
                formats: formats,
                view: view,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
