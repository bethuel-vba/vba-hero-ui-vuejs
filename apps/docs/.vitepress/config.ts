import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'HeroUI Vue',
  description: 'Beautiful, accessible Vue 3 components built with Tailwind CSS v4',
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Components', link: '/components/button' },
      { text: 'GitHub', link: 'https://github.com/your-org/heroui-vue' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'Installation', link: '/guide/installation' },
            { text: 'Theming', link: '/guide/theming' },
            { text: 'Customization', link: '/guide/customization' },
            { text: 'Dark Mode', link: '/guide/dark-mode' },
          ],
        },
      ],
      '/components/': [
        {
          text: 'Buttons',
          items: [
            { text: 'Button', link: '/components/button' },
            { text: 'Button Group', link: '/components/button-group' },
            { text: 'Toggle Button', link: '/components/toggle-button' },
            { text: 'Toggle Button Group', link: '/components/toggle-button-group' },
            { text: 'Close Button', link: '/components/close-button' },
          ],
        },
        {
          text: 'Forms',
          items: [
            { text: 'Input', link: '/components/input' },
            { text: 'Textarea', link: '/components/textarea' },
            { text: 'Text Field', link: '/components/textfield' },
            { text: 'Input Group', link: '/components/input-group' },
            { text: 'Input OTP', link: '/components/input-otp' },
            { text: 'Search Field', link: '/components/search-field' },
            { text: 'Number Field', link: '/components/number-field' },
            { text: 'Select', link: '/components/select' },
            { text: 'Checkbox', link: '/components/checkbox' },
            { text: 'Checkbox Group', link: '/components/checkbox-group' },
            { text: 'Radio', link: '/components/radio' },
            { text: 'Switch', link: '/components/switch' },
            { text: 'Switch Group', link: '/components/switch-group' },
            { text: 'Slider', link: '/components/slider' },
            { text: 'Form', link: '/components/form' },
            { text: 'Fieldset', link: '/components/fieldset' },
            { text: 'Label', link: '/components/label' },
            { text: 'Description', link: '/components/description' },
            { text: 'Error Message', link: '/components/error-message' },
            { text: 'Field Error', link: '/components/field-error' },
          ],
        },
        {
          text: 'Date & Time',
          items: [
            { text: 'Calendar', link: '/components/calendar' },
            { text: 'Range Calendar', link: '/components/range-calendar' },
            { text: 'Calendar Year Picker', link: '/components/calendar-year-picker' },
            { text: 'Date Field', link: '/components/date-field' },
            { text: 'Time Field', link: '/components/time-field' },
            { text: 'Date Input Group', link: '/components/date-input-group' },
            { text: 'Date Picker', link: '/components/date-picker' },
            { text: 'Date Range Picker', link: '/components/date-range-picker' },
          ],
        },
        {
          text: 'Color',
          items: [
            { text: 'Color Picker', link: '/components/color-picker' },
            { text: 'Color Area', link: '/components/color-area' },
            { text: 'Color Slider', link: '/components/color-slider' },
            { text: 'Color Field', link: '/components/color-field' },
            { text: 'Color Swatch', link: '/components/color-swatch' },
            { text: 'Color Swatch Picker', link: '/components/color-swatch-picker' },
            { text: 'Color Input Group', link: '/components/color-input-group' },
          ],
        },
        {
          text: 'Navigation',
          items: [
            { text: 'Tabs', link: '/components/tabs' },
            { text: 'Accordion', link: '/components/accordion' },
            { text: 'Disclosure', link: '/components/disclosure' },
            { text: 'Disclosure Group', link: '/components/disclosure-group' },
            { text: 'Breadcrumbs', link: '/components/breadcrumbs' },
            { text: 'Pagination', link: '/components/pagination' },
            { text: 'Link', link: '/components/link' },
            { text: 'Toolbar', link: '/components/toolbar' },
          ],
        },
        {
          text: 'Collections',
          items: [
            { text: 'Menu', link: '/components/menu' },
            { text: 'Dropdown', link: '/components/dropdown' },
            { text: 'List Box', link: '/components/list-box' },
            { text: 'Autocomplete', link: '/components/autocomplete' },
            { text: 'Combo Box', link: '/components/combo-box' },
          ],
        },
        {
          text: 'Overlays',
          items: [
            { text: 'Modal', link: '/components/modal' },
            { text: 'Drawer', link: '/components/drawer' },
            { text: 'Alert Dialog', link: '/components/alert-dialog' },
            { text: 'Tooltip', link: '/components/tooltip' },
            { text: 'Popover', link: '/components/popover' },
          ],
        },
        {
          text: 'Data Display',
          items: [
            { text: 'Card', link: '/components/card' },
            { text: 'Table', link: '/components/table' },
            { text: 'Badge', link: '/components/badge' },
            { text: 'Chip', link: '/components/chip' },
            { text: 'Avatar', link: '/components/avatar' },
            { text: 'Tag', link: '/components/tag' },
            { text: 'Tag Group', link: '/components/tag-group' },
            { text: 'Kbd', link: '/components/kbd' },
          ],
        },
        {
          text: 'Feedback',
          items: [
            { text: 'Alert', link: '/components/alert' },
            { text: 'Toast', link: '/components/toast' },
            { text: 'Spinner', link: '/components/spinner' },
            { text: 'Skeleton', link: '/components/skeleton' },
            { text: 'Progress Bar', link: '/components/progress-bar' },
            { text: 'Progress Circle', link: '/components/progress-circle' },
            { text: 'Meter', link: '/components/meter' },
            { text: 'Empty State', link: '/components/empty-state' },
          ],
        },
        {
          text: 'Typography',
          items: [{ text: 'Typography', link: '/components/typography' }],
        },
        {
          text: 'Layout',
          items: [
            { text: 'Separator', link: '/components/separator' },
            { text: 'Surface', link: '/components/surface' },
            { text: 'Header', link: '/components/header' },
            { text: 'Scroll Shadow', link: '/components/scroll-shadow' },
          ],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/your-org/heroui-vue' }],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2024 HeroUI Vue',
    },
  },
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }]],
})
