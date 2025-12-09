<template>
    <div class="grid w-full gap-4">
        <header class="flex items-start justify-between">
            <div class="grow">
                <p>All your transactions</p>
                <h1>Transactions</h1>
            </div>
        </header>
        <DataTable :columns="columns" :data="data" />
    </div>
</template>
<script setup>
import { columns } from './columnsTransactions'
import DataTable from '../../components/DataTable/index.vue'

definePageMeta({
    middleware: ['protected'],
    role: 'admin',
})

const { data } = useTransaction()

onMounted(() => {
    data.value = generateRandomValue(50)
})

function generateRandomValue(number = 10) {
    const res = []
    const statuses = ['pending', 'processing', 'completed']
    const emails = ['example@gmail.com', 'm@example.com', 'test@example.com', 'user@example.com']
    for (let i = 0; i < number; i++) {
        const id = Math.random().toString(36).substr(2, 8)
        const amount = Math.floor(Math.random() * 500) + 50
        const status = statuses[Math.floor(Math.random() * statuses.length)]
        const email = emails[Math.floor(Math.random() * emails.length)]
        res.push({ id, amount, status, email })
    }
    return res
}

</script>