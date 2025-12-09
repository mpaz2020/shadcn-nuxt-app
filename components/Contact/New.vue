<script setup>
import useHelpers from '~/composables/useHelper';
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'

const { loading, open } = useHelpers()
const { current, getData } = useContact()

async function createNewContact(data) {
    try {
        loading.value = true
        await $fetch('/api/v1/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: data
        })
        await getData()
    } catch (error) {
        console.log(error);
    }
    finally {
        loading.value = false
        open.value = false
    }
}

const roles = ref([])
const formSchema = toTypedSchema(z.object({
    name: z.string().min(2).max(50).optional(),
    password: z.string().min(2).max(50).regex(/^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/),
    email: z.string().email().min(2).max(50),
    roleId: z.number().optional(),
}))

const { handleSubmit } = useForm({
    validationSchema: formSchema,
})

onMounted(async () => {
    if (!roles.value.length) {
        await getRoles()
    }
})


async function getRoles() {
    const res = await $fetch('/api/v1/roles')
    roles.value = res
    return res
}

const onSubmit = handleSubmit(async (values) => {
    await createNewContact(values)
})


function nuevo() {
    current.value = null
    open.value = true
}
</script>

<template>
    <AlertDialog :open="open">
        <AlertDialogTrigger>
            <Button @click="nuevo">Add a new contact</Button>
        </AlertDialogTrigger>
        <form class="space-y-6" @submit="onSubmit">
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle class="text-center">
                        {{ current ? 'Edit contact' : 'Create a new contact' }}
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        <FormField v-slot="{ componentField }" name="name">
                            <FormItem>
                                <FormLabel> Name</FormLabel>
                                <FormControl>
                                    <Input type="text" v-bind="componentField" :model-value="current?.name" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                        <FormField v-slot="{ componentField }" name="password" v-if="!current">
                            <FormItem>
                                <FormLabel>Password</FormLabel>
                                <FormControl>
                                    <Input type="password" v-bind="componentField" autocomplete="new-password" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                        <FormField v-slot="{ componentField }" name="email">
                            <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                    <Input type="email" v-bind="componentField" :model-value="current?.email" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                        <FormField v-slot="{ componentField }" name="roleId">
                            <FormItem>
                                <FormLabel>Role</FormLabel>
                                <FormControl>
                                    <Select v-bind="componentField" :model-value="current?.roleId">
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Roles</SelectLabel>
                                                <SelectItem v-for="(role, index) in roles" :key="'' + index"
                                                    :value="role.id">
                                                    {{ role.name }}
                                                </SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel @click="open = false">Cancel</AlertDialogCancel>
                    <AlertDialogAction @click="onSubmit">Create</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </form>
    </AlertDialog>
</template>