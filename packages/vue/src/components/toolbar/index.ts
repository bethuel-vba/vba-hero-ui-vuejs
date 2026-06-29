import { defineComponent, h } from 'vue'
import {
  ToolbarButton,
  ToolbarLink,
  ToolbarSeparator,
  ToolbarToggleGroup,
  ToolbarToggleItem,
} from 'reka-ui'
import Toolbar from './Toolbar.vue'

const ToolbarButtonItem = defineComponent({
  name: 'ToolbarButtonItem',
  props: { class: { type: String, default: undefined } },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        ToolbarButton,
        { 'data-slot': 'toolbar-button', class: props.class, ...attrs },
        () => slots.default?.(),
      )
  },
})

const ToolbarLinkItem = defineComponent({
  name: 'ToolbarLinkItem',
  props: { class: { type: String, default: undefined } },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        ToolbarLink,
        { 'data-slot': 'toolbar-link', class: props.class, ...attrs },
        () => slots.default?.(),
      )
  },
})

const ToolbarSeparatorItem = defineComponent({
  name: 'ToolbarSeparatorItem',
  props: { class: { type: String, default: undefined } },
  setup(props, { attrs }) {
    return () =>
      h(ToolbarSeparator, {
        'data-slot': 'toolbar-separator',
        class: ['separator', props.class],
        ...attrs,
      })
  },
})

const ToolbarToggleGroupItem = defineComponent({
  name: 'ToolbarToggleGroupComponent',
  props: {
    type: { type: String, default: 'single' },
    class: { type: String, default: undefined },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        ToolbarToggleGroup,
        { type: props.type as any, 'data-slot': 'toolbar-toggle-group', class: props.class, ...attrs },
        () => slots.default?.(),
      )
  },
})

const ToolbarToggleButton = defineComponent({
  name: 'ToolbarToggleButton',
  props: {
    value: { type: String, required: true },
    class: { type: String, default: undefined },
  },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        ToolbarToggleItem,
        { value: props.value, 'data-slot': 'toolbar-toggle-item', class: ['toggle-button', props.class], ...attrs },
        () => slots.default?.(),
      )
  },
})

const CompoundToolbar = Object.assign(Toolbar, {
  Root: Toolbar,
  Button: ToolbarButtonItem,
  Link: ToolbarLinkItem,
  Separator: ToolbarSeparatorItem,
  ToggleGroup: ToolbarToggleGroupItem,
  ToggleItem: ToolbarToggleButton,
})

export {
  CompoundToolbar as Toolbar,
  Toolbar as ToolbarRoot,
  ToolbarButtonItem as ToolbarButton,
  ToolbarLinkItem as ToolbarLink,
  ToolbarSeparatorItem as ToolbarSeparator,
  ToolbarToggleGroupItem as ToolbarToggleGroup,
  ToolbarToggleButton as ToolbarToggleItem,
}
export { toolbarVariants } from './toolbar.styles'
export type { ToolbarVariants } from './toolbar.styles'
