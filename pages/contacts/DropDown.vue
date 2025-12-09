<script setup lang="ts">
import { MoreHorizontal } from 'lucide-vue-next'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import useHelpers from '~/composables/useHelper'


defineProps<{
    payment: {
        id: string
    }
}>()

const { getData, current } = useContact()

function copy(id: string) {
    navigator.clipboard.writeText(id)
}


const { open } = useHelpers()
const confirm = ref(false)
async function eliminar(id: string) {
    try {
        await $fetch('/api/v1/users/' + id, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        await getData()
    } catch (error) {
        console.log(error);
    }
}

function editar(data: any) {
    current.value = data
    open.value = true
}

</script>

<template>
    <DropdownMenu>
        <DropdownMenuTrigger as-child>
            <Button variant="ghost" class="w-8 h-6 p-0">
                <span class="sr-only">Open menu</span>
                <MoreHorizontal class="w-4 h-4" />
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem @click="editar(payment)">Edit</DropdownMenuItem>
            <DropdownMenuItem @click="eliminar(payment.id)">Delete</DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
</template>