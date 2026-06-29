<script lang="ts">
export const meta = { title: 'Table', category: 'Data Display' }
</script>

<script setup lang="ts">
import { Table } from 'vba-heroui-vue'

interface Invoice {
  id: string
  customer: string
  status: string
  amount: string
}

const rows: Invoice[] = [
  { id: 'INV-1001', customer: 'Acme Corp', status: 'Paid', amount: '$1,200.00' },
  { id: 'INV-1002', customer: 'Globex Inc', status: 'Pending', amount: '$840.50' },
  { id: 'INV-1003', customer: 'Initech', status: 'Overdue', amount: '$3,410.00' },
  { id: 'INV-1004', customer: 'Umbrella LLC', status: 'Paid', amount: '$560.00' },
  { id: 'INV-1005', customer: 'Stark Industries', status: 'Pending', amount: '$9,999.99' },
]

const variants: Array<'primary' | 'secondary'> = ['primary', 'secondary']
</script>

<template>
  <div class="space-y-8">
    <section v-for="v in variants" :key="v">
      <h3 class="mb-3 text-sm font-medium text-muted">{{ v }}</h3>
      <Table :variant="v">
        <Table.Header>
          <Table.Row>
            <Table.Head>Invoice</Table.Head>
            <Table.Head>Customer</Table.Head>
            <Table.Head>Status</Table.Head>
            <Table.Head>Amount</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row v-for="row in rows" :key="row.id">
            <Table.Cell>{{ row.id }}</Table.Cell>
            <Table.Cell>{{ row.customer }}</Table.Cell>
            <Table.Cell>{{ row.status }}</Table.Cell>
            <Table.Cell>{{ row.amount }}</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    </section>
  </div>
</template>
