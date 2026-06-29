import Modal from './Modal.vue';
import { defineComponent, h } from 'vue';
import { DialogTrigger, DialogTitle, DialogDescription, DialogClose } from 'reka-ui';
const ModalHeader = defineComponent({ name: 'ModalHeader', setup(_, { slots, attrs }) { return () => h('div', { class: 'modal__header', 'data-slot': 'modal-header', ...attrs }, slots.default?.()); } });
const ModalHeading = defineComponent({ name: 'ModalHeading', setup(_, { slots, attrs }) { return () => h(DialogTitle, { class: 'modal__heading', 'data-slot': 'modal-heading', ...attrs }, () => slots.default?.()); } });
const ModalDescription = defineComponent({ name: 'ModalDescription', setup(_, { slots, attrs }) { return () => h(DialogDescription, { class: 'modal__body', 'data-slot': 'modal-body', ...attrs }, () => slots.default?.()); } });
const ModalBody = defineComponent({ name: 'ModalBody', setup(_, { slots, attrs }) { return () => h('div', { class: 'modal__body', 'data-slot': 'modal-body', ...attrs }, slots.default?.()); } });
const ModalFooter = defineComponent({ name: 'ModalFooter', setup(_, { slots, attrs }) { return () => h('div', { class: 'modal__footer', 'data-slot': 'modal-footer', ...attrs }, slots.default?.()); } });
const ModalTrigger = DialogTrigger;
const ModalClose = DialogClose;
const CompoundModal = Object.assign(Modal, {
    Trigger: ModalTrigger,
    Header: ModalHeader,
    Heading: ModalHeading,
    Description: ModalDescription,
    Body: ModalBody,
    Footer: ModalFooter,
    Close: ModalClose,
});
export { CompoundModal as Modal, ModalHeader, ModalHeading, ModalBody, ModalDescription, ModalFooter, ModalTrigger, ModalClose };
