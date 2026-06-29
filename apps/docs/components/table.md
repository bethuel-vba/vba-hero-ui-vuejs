# Table

A styled, accessible data table composed from semantic sub-components.

## Import

```ts
import { Table } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { Table } from 'vba-heroui-vue'

const invoices = [
  { id: 'INV001', status: 'Paid', method: 'Credit Card', amount: '$250.00' },
  { id: 'INV002', status: 'Pending', method: 'PayPal', amount: '$150.00' },
  { id: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: '$350.00' },
]
</script>

<template>
  <Table>
    <Table.Caption>A list of recent invoices.</Table.Caption>
    <Table.Header>
      <Table.Row>
        <Table.Head>Invoice</Table.Head>
        <Table.Head>Status</Table.Head>
        <Table.Head>Method</Table.Head>
        <Table.Head>Amount</Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      <Table.Row v-for="invoice in invoices" :key="invoice.id">
        <Table.Cell>{{ invoice.id }}</Table.Cell>
        <Table.Cell>{{ invoice.status }}</Table.Cell>
        <Table.Cell>{{ invoice.method }}</Table.Cell>
        <Table.Cell>{{ invoice.amount }}</Table.Cell>
      </Table.Row>
    </Table.Body>
    <Table.Footer>
      <Table.Row>
        <Table.Cell :colspan="3">Total</Table.Cell>
        <Table.Cell>$750.00</Table.Cell>
      </Table.Row>
    </Table.Footer>
  </Table>
</template>
```

## Scroll behaviour

By default the table is wrapped in a horizontally scrollable container. Disable
it to let the table size naturally:

```vue
<template>
  <Table :scrollable="false">…</Table>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `scrollable` | `boolean` | `true` | Wrap the table in a horizontally-scrollable container |

Any other attributes are forwarded to the underlying `<table>` element.

## Sub-components

| Component | Element | Description |
|-----------|---------|-------------|
| `Table` / `Table.Root` | `<table>` | Table root |
| `Table.Header` | `<thead>` | Header section |
| `Table.Body` | `<tbody>` | Body section |
| `Table.Footer` | `<tfoot>` | Footer section |
| `Table.Row` | `<tr>` | A row |
| `Table.Head` / `Table.Column` | `<th scope="col">` | Column header cell |
| `Table.Cell` | `<td>` | Data cell |
| `Table.Caption` | `<caption>` | Accessible table caption |

Each sub-component accepts a `class` that merges with its base style, plus any
standard element attributes (e.g. `colspan` on cells).

## Customization

Override the BEM classes (`table`, `table__header`, `table__body`,
`table__row`, `table__head`, `table__cell`, `table__caption`,
`table__footer`) in your theme.
