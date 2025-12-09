import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import DropdownAction from './DropDown.vue'
import { Checkbox } from '@/components/ui/checkbox'

export const columns: ColumnDef<any>[] = [
    {
        id: 'select',
        header: ({ table }) => h(Checkbox, {
            'checked': table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate'),
            'onUpdate:checked': value => table.toggleAllPageRowsSelected(!!value),
            'ariaLabel': 'Select all',
        }),
        cell: ({ row }) => {
            return h(Checkbox, {
                'checked': row.getIsSelected(),
                'onUpdate:checked': value => row.toggleSelected(!!value),
                'ariaLabel': 'Select row',
            })
        },
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: 'name',
        header: () => h('div', { class: 'text-left' }, 'Name'),
        cell: ({ row }: any) => {
            const name = row.getValue('name')
            return h('div', { class: 'text-left font-medium' }, name)
        },
    },
    {
        accessorKey: 'email',
        header: () => h('div', { class: 'text-left' }, 'Email'),
        cell: ({ row }: any) => {
            const email = row.getValue('email')
            return h('div', { class: 'text-left font-medium' }, email)
        },
    },
    {
        accessorKey: 'role',
        header: () => h('div', { class: 'text-left' }, 'Role'),
        cell: ({ row }: any) => {
            const role = row.getValue('role')
            return h('div', { class: 'text-left font-medium' }, role?.name)
        },
    },
    {
        accessorKey: 'createdAt',
        header: () => h('div', { class: 'text-left' }, 'createdAt'),
        cell: ({ row }: any) => {
            const createdAt = row.getValue('createdAt')
            return h('div', { class: 'text-left font-medium' }, createdAt ? new Date(createdAt)?.toLocaleString() : '')
        },
    },
    {
        accessorKey: 'id',
        header: () => h('div', { class: 'text-left' }, 'ID'),
        cell: ({ row }: any) => {
            const id = row.getValue('id')
            return h('div', { class: 'text-left font-medium' }, id)
        },
    },
    {
        id: 'actions',
        enableHiding: false,
        cell: ({ row }) => {
            const payment = row.original
            return h('div', { class: 'relative' }, h(DropdownAction, {
                payment,
            }))
        },
    },
]