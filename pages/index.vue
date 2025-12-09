<template>
    <div class="grid w-full gap-4">
        <header class="flex items-start justify-between">
            <div class="grow">
                <p>Hi, welcome back {{ user?.firstName }} !</p>
                <h1>Dashboard</h1>
            </div>
            <ProductNew />
            <DropdownMenu>
                <DropdownMenuTrigger as-child>
                    <Button variant="outline">
                        <Icon icon="radix-icons:moon"
                            class="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Icon icon="radix-icons:sun"
                            class="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                        <span class="sr-only">Toggle theme</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem @click="colorMode.preference = 'light'">
                        Light
                    </DropdownMenuItem>
                    <DropdownMenuItem @click="colorMode.preference = 'dark'">
                        Dark
                    </DropdownMenuItem>
                    <DropdownMenuItem @click="colorMode.preference = 'system'">
                        System
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </header>
        <main class="grid gap-4">
            <Tabs default-value="Today" @update:model-value="val => setCategory(val)">
                <TabsList class="max-w-[400px]">
                    <TabsTrigger v-for="(item, index) in list" :key="index" :value="item.title">
                        {{ item.title }}
                    </TabsTrigger>
                </TabsList>
                <TabsContent v-for="(item, index) in list" :key="index" :value="item.title">
                    <Chart v-if="data.length > 0" :currentCategory="currentCategory" :data="data" />
                </TabsContent>
            </Tabs>
        </main>
        <footer>
            <div class="grid gap-4 lg:grid-cols-3">
                <Card v-for="(card, index) in cards" :key="index" :card="card" />
            </div>
        </footer>
    </div>
</template>
<script setup>
import { Icon } from '@iconify/vue'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
const cards = [
    {
        title: 'Sales',
        progression: 12,
        amount: 84.44,
        label: 'last month',
        description: 'Sales of last month',
        icon: 'ic:baseline-trending-up'
    },
    {
        title: 'Sales',
        progression: 12,
        amount: 84.44,
        label: 'last month',
        description: 'Sales of last month',
        icon: 'ic:baseline-trending-up'
    },
    {
        title: 'Sales',
        progression: 12,
        amount: 84.44,
        label: 'last month',
        description: 'Sales of last month',
        icon: 'ic:baseline-trending-up'
    }
]
const list = [
    {
        title: 'Today'
    },
    {
        title: 'Week'
    },
    {
        title: 'Month'
    },
    {
        title: 'Year'
    }
]
const currentCategory = ref('today')
const data = ref([])
const colorMode = useColorMode()
function generateRandomValue(number = 7) {
    const res = []
    for (let i = 0; i < number; i++) {
        res.push(Math.floor(Math.random() * 100))
    }
    return res
}

function setCategory(e) {
    currentCategory.value = e?.toLowerCase()
    switch (currentCategory.value) {
        case 'today':
            data.value = generateRandomValue(24)
            break;
        case 'week':
            data.value = generateRandomValue(7)
            break;
        case 'month':
            data.value = generateRandomValue(31)
            break;
        case 'year':
            data.value = generateRandomValue(12)
            break;
        default:
            data.value = generateRandomValue(24)
            break;
    }
}

onMounted(() => {
    data.value = generateRandomValue(24)
})

definePageMeta({
    middleware: ['protected'],
    role: 'admin',
})

const user = useAuthenticatedUser();
</script>
