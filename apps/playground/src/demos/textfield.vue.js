import { ref } from 'vue';
import { TextField, Label, Description, FieldError } from 'vba-heroui-vue';
export const meta = { title: 'Text Field', category: 'Forms' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const name = ref('');
    const email = ref('');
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
    const __VLS_0 = {}.TextField;
    /** @type {[typeof __VLS_components.TextField, typeof __VLS_components.TextField, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        ...{ class: "max-w-xs" },
    }));
    const __VLS_2 = __VLS_1({
        ...{ class: "max-w-xs" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    __VLS_3.slots.default;
    const __VLS_4 = {}.Label;
    /** @type {[typeof __VLS_components.Label, typeof __VLS_components.Label, ]} */ ;
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
        for: "tf-name",
    }));
    const __VLS_6 = __VLS_5({
        for: "tf-name",
    }, ...__VLS_functionalComponentArgsRest(__VLS_5));
    __VLS_7.slots.default;
    var __VLS_7;
    const __VLS_8 = ((__VLS_ctx.TextField.Input));
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        id: "tf-name",
        modelValue: (__VLS_ctx.name),
        placeholder: "Jane Doe",
    }));
    const __VLS_10 = __VLS_9({
        id: "tf-name",
        modelValue: (__VLS_ctx.name),
        placeholder: "Jane Doe",
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    const __VLS_12 = {}.Description;
    /** @type {[typeof __VLS_components.Description, typeof __VLS_components.Description, ]} */ ;
    // @ts-ignore
    const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({}));
    const __VLS_14 = __VLS_13({}, ...__VLS_functionalComponentArgsRest(__VLS_13));
    __VLS_15.slots.default;
    var __VLS_15;
    var __VLS_3;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_16 = {}.TextField;
    /** @type {[typeof __VLS_components.TextField, typeof __VLS_components.TextField, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        fullWidth: true,
    }));
    const __VLS_18 = __VLS_17({
        fullWidth: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    const __VLS_20 = {}.Label;
    /** @type {[typeof __VLS_components.Label, typeof __VLS_components.Label, ]} */ ;
    // @ts-ignore
    const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
        for: "tf-email",
    }));
    const __VLS_22 = __VLS_21({
        for: "tf-email",
    }, ...__VLS_functionalComponentArgsRest(__VLS_21));
    __VLS_23.slots.default;
    var __VLS_23;
    const __VLS_24 = ((__VLS_ctx.TextField.Input));
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        id: "tf-email",
        modelValue: (__VLS_ctx.email),
        type: "email",
        placeholder: "you@example.com",
    }));
    const __VLS_26 = __VLS_25({
        id: "tf-email",
        modelValue: (__VLS_ctx.email),
        type: "email",
        placeholder: "you@example.com",
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    var __VLS_19;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_28 = {}.TextField;
    /** @type {[typeof __VLS_components.TextField, typeof __VLS_components.TextField, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        ...{ class: "max-w-xs" },
        invalid: true,
    }));
    const __VLS_30 = __VLS_29({
        ...{ class: "max-w-xs" },
        invalid: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    __VLS_31.slots.default;
    const __VLS_32 = {}.Label;
    /** @type {[typeof __VLS_components.Label, typeof __VLS_components.Label, ]} */ ;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
        for: "tf-err",
        isInvalid: true,
    }));
    const __VLS_34 = __VLS_33({
        for: "tf-err",
        isInvalid: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_33));
    __VLS_35.slots.default;
    var __VLS_35;
    const __VLS_36 = ((__VLS_ctx.TextField.Input));
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
        id: "tf-err",
        invalid: true,
        placeholder: "taken",
    }));
    const __VLS_38 = __VLS_37({
        id: "tf-err",
        invalid: true,
        placeholder: "taken",
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    const __VLS_40 = {}.FieldError;
    /** @type {[typeof __VLS_components.FieldError, typeof __VLS_components.FieldError, ]} */ ;
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({}));
    const __VLS_42 = __VLS_41({}, ...__VLS_functionalComponentArgsRest(__VLS_41));
    __VLS_43.slots.default;
    var __VLS_43;
    var __VLS_31;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_44 = {}.TextField;
    /** @type {[typeof __VLS_components.TextField, typeof __VLS_components.TextField, ]} */ ;
    // @ts-ignore
    const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
        ...{ class: "max-w-xs" },
        disabled: true,
    }));
    const __VLS_46 = __VLS_45({
        ...{ class: "max-w-xs" },
        disabled: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_45));
    __VLS_47.slots.default;
    const __VLS_48 = {}.Label;
    /** @type {[typeof __VLS_components.Label, typeof __VLS_components.Label, ]} */ ;
    // @ts-ignore
    const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
        for: "tf-dis",
        isDisabled: true,
    }));
    const __VLS_50 = __VLS_49({
        for: "tf-dis",
        isDisabled: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_49));
    __VLS_51.slots.default;
    var __VLS_51;
    const __VLS_52 = ((__VLS_ctx.TextField.Input));
    // @ts-ignore
    const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
        id: "tf-dis",
        disabled: true,
        placeholder: "Cannot edit",
    }));
    const __VLS_54 = __VLS_53({
        id: "tf-dis",
        disabled: true,
        placeholder: "Cannot edit",
    }, ...__VLS_functionalComponentArgsRest(__VLS_53));
    var __VLS_47;
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['max-w-xs']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['max-w-xs']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['max-w-xs']} */ ;
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                TextField: TextField,
                Label: Label,
                Description: Description,
                FieldError: FieldError,
                name: name,
                email: email,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
