<template>
    <div>
        account
    </div>
</template>
<script setup>
const loading = ref(false)
definePageMeta({
    middleware: ['protected'],
    role: 'admin',
})
</script>