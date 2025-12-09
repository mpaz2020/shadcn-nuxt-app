<template>
    <div class="grid w-full gap-4">
        <header class="flex items-start justify-between">
            <div class="grow">
                <p>All your contacts</p>
                <h1>Contacts</h1>
            </div>
            <ContactNew />
        </header>
        <DataTable :columns="columns" :data="data" />
    </div>
</template>
<script setup>
import { columns } from './columnsContact'
import DataTable from '../../components/DataTable/index.vue'

definePageMeta({
    middleware: ['protected'],
    role: 'admin',
})

const { getData, data } = useContact()

onMounted(() => {
    if (!data.value.length) {
        getData()
    }
})


</script>