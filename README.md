# HeroUI Vue

A Vue 3 port of [HeroUI](https://www.heroui.com/) — beautiful, accessible, and fully customizable components built with Tailwind CSS v4.

## Features

- **87 components** covering all common UI patterns
- **Fully customizable** via CSS variables — change colors, radius, spacing globally
- **Dark mode** built-in with `useTheme` composable
- **Accessible** — built on [Reka UI](https://reka-ui.com/) headless primitives
- **TypeScript** — fully typed props and emits
- **Tailwind CSS v4** — no extra config needed

## Installation

```bash
# npm
npm install heroui-vue

# yarn
yarn add heroui-vue

# pnpm
pnpm add heroui-vue
```

## Setup

### 1. Import styles

In your main entry file (`main.ts`):

```ts
import { createApp } from 'vue'
import App from './App.vue'

// Import HeroUI Vue styles (includes Tailwind CSS v4 + all component styles)
import 'heroui-vue/styles'

const app = createApp(App)
app.mount('#app')
```

### 2. Configure Tailwind (optional, for custom utilities)

If your project uses Tailwind CSS v4, add this to your CSS entry:

```css
@import "tailwindcss";
@import "heroui-vue/styles";
```

### 3. Use components

```vue
<script setup lang="ts">
import { Button, Card, Badge } from 'heroui-vue'
</script>

<template>
  <Card>
    <Card.Header>
      <Card.Title>Hello World</Card.Title>
    </Card.Header>
    <Card.Content>
      <Button variant="primary">Click me</Button>
      <Badge color="success">Active</Badge>
    </Card.Content>
  </Card>
</template>
```

## Theming & Customization

HeroUI Vue uses CSS custom properties for theming. Override them globally or per-component:

```css
:root {
  /* Change primary accent color */
  --accent: oklch(0.65 0.22 270);

  /* Change border radius */
  --radius: 0.25rem;

  /* Change font */
  font-family: 'Inter', sans-serif;
}
```

### Dark Mode

```ts
import { useTheme } from 'heroui-vue'

const { theme, setTheme } = useTheme()

setTheme('dark')   // or 'light', 'system'
```

### Custom Theme

Add a `data-theme` attribute to your root element:

```html
<html data-theme="my-brand">
```

```css
[data-theme="my-brand"] {
  --accent: oklch(0.65 0.22 150);  /* green accent */
  --radius: 0.75rem;
}
```

## Components

| Category | Components |
|----------|-----------|
| **Buttons** | Button, ButtonGroup, ToggleButton, ToggleButtonGroup |
| **Forms** | Input, Textarea, Textfield, Checkbox, CheckboxGroup, Radio, RadioGroup, Switch, SwitchGroup, Select, NumberField, SearchField |
| **Navigation** | Tabs, Breadcrumbs, Pagination, Link, Accordion, Disclosure |
| **Overlay** | Modal, Drawer, Popover, Tooltip, AlertDialog |
| **Feedback** | Alert, Spinner, Skeleton, ProgressBar, ProgressCircle, Meter, Toast |
| **Data Display** | Card, Badge, Chip, Avatar, Table, Tag, TagGroup, ListBox |
| **Date & Time** | DatePicker, DateField, TimePicker, Calendar, RangeCalendar |
| **Colors** | ColorPicker, ColorArea, ColorSlider, ColorSwatch |
| **Layout** | Separator, ScrollShadow, Surface, Header |
| **Typography** | Typography, Kbd |

## Development

```bash
# Install dependencies
pnpm install

# Start docs dev server
pnpm dev

# Build all packages
pnpm build

# Run tests
pnpm test
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT
