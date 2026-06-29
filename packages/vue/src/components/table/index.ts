import { defineComponent, h } from 'vue'
import { cn } from '@heroui-vue/core'
import Table from './Table.vue'

/** Build a thin element wrapper that merges a base BEM class with a passed `class`. */
function elementPart(name: string, tag: string, baseClass: string, extraAttrs: Record<string, unknown> = {}) {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { slots, attrs }) {
      const { class: userClass, ...rest } = attrs as Record<string, unknown>
      return () =>
        h(tag, { class: cn(baseClass, userClass as string), ...extraAttrs, ...rest }, slots.default?.())
    },
  })
}

const TableHeader = elementPart('TableHeader', 'thead', 'table__header', { 'data-slot': 'table-header' })
const TableBody = elementPart('TableBody', 'tbody', 'table__body', { 'data-slot': 'table-body' })
const TableFooter = elementPart('TableFooter', 'tfoot', 'table__footer', { 'data-slot': 'table-footer' })
const TableRow = elementPart('TableRow', 'tr', 'table__row', { 'data-slot': 'table-row' })
const TableHead = elementPart('TableHead', 'th', 'table__column', { scope: 'col', 'data-slot': 'table-column' })
const TableCell = elementPart('TableCell', 'td', 'table__cell', { 'data-slot': 'table-cell' })
const TableCaption = elementPart('TableCaption', 'caption', 'table__caption')

const CompoundTable = Object.assign(Table, {
  Root: Table,
  Header: TableHeader,
  Body: TableBody,
  Footer: TableFooter,
  Row: TableRow,
  Head: TableHead,
  // `Column` is an alias for the column header cell (familiar naming).
  Column: TableHead,
  Cell: TableCell,
  Caption: TableCaption,
})

export {
  CompoundTable as Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableHead as TableColumn,
  TableCell,
  TableCaption,
}
