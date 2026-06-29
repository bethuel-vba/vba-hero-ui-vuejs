import Drawer from './Drawer.vue'
import { defineComponent, h } from 'vue'
import { DialogTitle, DialogClose } from 'reka-ui'

const DrawerHeader = defineComponent({ name: 'DrawerHeader', setup(_, { slots, attrs }) { return () => h('div', { class: 'drawer__header', 'data-slot': 'drawer-header', ...attrs }, slots.default?.()) } })
const DrawerTitle = defineComponent({ name: 'DrawerTitle', setup(_, { slots, attrs }) { return () => h(DialogTitle, { class: 'drawer__heading', 'data-slot': 'drawer-heading', ...attrs }, () => slots.default?.()) } })
const DrawerBody = defineComponent({ name: 'DrawerBody', setup(_, { slots, attrs }) { return () => h('div', { class: 'drawer__body', 'data-slot': 'drawer-body', ...attrs }, slots.default?.()) } })
const DrawerFooter = defineComponent({ name: 'DrawerFooter', setup(_, { slots, attrs }) { return () => h('div', { class: 'drawer__footer', 'data-slot': 'drawer-footer', ...attrs }, slots.default?.()) } })
const DrawerHandle = defineComponent({ name: 'DrawerHandle', setup(_, { attrs }) { return () => h('div', { class: 'drawer__handle', 'data-slot': 'drawer-handle', 'aria-hidden': 'true', ...attrs }, [h('div', { 'data-slot': 'drawer-handle-bar' })]) } })
const DrawerClose = DialogClose

const CompoundDrawer = Object.assign(Drawer, { Header: DrawerHeader, Title: DrawerTitle, Body: DrawerBody, Footer: DrawerFooter, Handle: DrawerHandle, Close: DrawerClose })
export { CompoundDrawer as Drawer, DrawerHeader, DrawerTitle, DrawerBody, DrawerFooter, DrawerHandle, DrawerClose }
