import { ref } from 'vue';
import { SwitchGroup, Switch, Label } from 'vba-heroui-vue';
export const meta = { title: 'Switch Group', category: 'Forms' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const wifi = ref(true);
    const bluetooth = ref(false);
    const airplane = ref(false);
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
    const __VLS_0 = {}.SwitchGroup;
    /** @type {[typeof __VLS_components.SwitchGroup, typeof __VLS_components.SwitchGroup, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        orientation: "vertical",
    }));
    const __VLS_2 = __VLS_1({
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
    const __VLS_8 = {}.Switch;
    /** @type {[typeof __VLS_components.Switch, typeof __VLS_components.Switch, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        modelValue: (__VLS_ctx.wifi),
    }));
    const __VLS_10 = __VLS_9({
        modelValue: (__VLS_ctx.wifi),
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    var __VLS_11;
    const __VLS_12 = {}.Switch;
    /** @type {[typeof __VLS_components.Switch, typeof __VLS_components.Switch, ]} */ ;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
        modelValue: (__VLS_ctx.bluetooth),
    }));
    const __VLS_14 = __VLS_13({
        modelValue: (__VLS_ctx.bluetooth),
    }, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    var __VLS_15;
    const __VLS_16 = {}.Switch;
    /** @type {[typeof __VLS_components.Switch, typeof __VLS_components.Switch, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        modelValue: (__VLS_ctx.airplane),
    }));
    const __VLS_18 = __VLS_17({
        modelValue: (__VLS_ctx.airplane),
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    var __VLS_19;
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "mt-3 text-sm text-muted" },
    });
    (__VLS_ctx.wifi);
    (__VLS_ctx.bluetooth);
    (__VLS_ctx.airplane);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_20 = {}.SwitchGroup;
    /** @type {[typeof __VLS_components.SwitchGroup, typeof __VLS_components.SwitchGroup, ]} */ ;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        orientation: "horizontal",
    }));
    const __VLS_22 = __VLS_21({
        orientation: "horizontal",
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    __VLS_23.slots.default;
    const __VLS_24 = {}.Switch;
    /** @type {[typeof __VLS_components.Switch, typeof __VLS_components.Switch, ]} */ ;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        modelValue: (true),
    }));
    const __VLS_26 = __VLS_25({
        modelValue: (true),
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    __VLS_27.slots.default;
    var __VLS_27;
    const __VLS_28 = {}.Switch;
    /** @type {[typeof __VLS_components.Switch, typeof __VLS_components.Switch, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        modelValue: (false),
    }));
    const __VLS_30 = __VLS_29({
        modelValue: (false),
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    __VLS_31.slots.default;
    var __VLS_31;
    const __VLS_32 = {}.Switch;
    /** @type {[typeof __VLS_components.Switch, typeof __VLS_components.Switch, ]} */ ;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
        modelValue: (true),
    }));
    const __VLS_34 = __VLS_33({
        modelValue: (true),
    }, ...__VLS_functionalComponentArgsRest(__VLS_33));
    __VLS_35.slots.default;
    var __VLS_35;
    var __VLS_23;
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
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                SwitchGroup: SwitchGroup,
                Switch: Switch,
                Label: Label,
                wifi: wifi,
                bluetooth: bluetooth,
                airplane: airplane,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
