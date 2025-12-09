import type { ColumnDef } from '@tanstack/vue-table'
import { h } from 'vue'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Pencil1Icon, TrashIcon } from '@radix-icons/vue'
import { MySelect } from '@/components/MySelect'


const { data, current } = useTransaction()

export const columns: ColumnDef<any>[] = [
    {
        accessorKey: 'email',
        header: () => h('div', { class: 'text-left' }, 'Email'),
        cell: ({ row }: any) => {
            const payment = row
            const email = row.getValue('email')
            return h('div', { class: 'relative' }, current.value?.id === payment.id ? h(Input, { 'type': 'email', 'model-value': email, class: 'text-left font-medium h-6' }) : email)
        },
    },
    {
        accessorKey: 'amount',
        header: () => h('div', { class: 'text-left' }, 'Amount'),
        cell: ({ row }: any) => {
            const payment = row
            const amount = row.getValue('amount')
            return h('div', { class: 'text-left font-medium' }, current.value?.id === payment.id ? h(Input, { 'type': 'number', 'model-value': amount, class: 'text-left font-medium h-6' }) : '$' + amount)
        },
    },
    {
        accessorKey: 'status',
        header: () => h('div', { class: 'text-left' }, 'Status'),
        cell: ({ row }: any) => {
            const payment = row.original
            return h('div', { class: 'text-left font-medium' }, current.value?.id === row.id ? h(MySelect, {
                modelValue: payment.status, class: 'text-left font-medium h-6', 'onUpdate:modelValue': (value: string) => {
                    data.value.forEach((r: any, i: number) => {
                        if (r.id === payment.id) {
                            data.value[i].status = value
                        }
                    })
                }

            }) : payment.status)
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
            const payment = row
            return h('div', { class: 'flex items-center  text-left font-medium' },
                [
                    h(Button, {
                        'size': 'xs',
                        variant: 'link',
                    }, h(Pencil1Icon, {
                        class: 'text-blue-400',
                        onClick: () => {
                            if (current.value?.id === payment.id) {
                                current.value = null
                            } else {
                                current.value = payment
                            }
                        }
                    })
                    ),
                    h(Button, {
                        'size': 'xs',
                        variant: 'link',
                    }, h(TrashIcon, {
                        class: 'text-red-400',
                        onClick: () => {
                            console.log(payment);
                        }
                    })
                    )
                ]
            )
        }
    },
]