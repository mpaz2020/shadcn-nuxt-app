<template>
  <main class="min-h-screen flex flex-col justify-center items-center ">
    <form class="space-y-6" @submit="onSubmit">
      <div class="mb-8 text-center">
        <h3 class="text-3xl font-extrabold">Sign in</h3>
        <p class="text-sm mt-4 leading-relaxed">Sign in to your account and explore a world of
          possibilities. Your journey begins here.</p>
      </div>
      <FormField v-slot="{ componentField }" name="username">
        <FormItem>
          <FormLabel>Username</FormLabel>
          <FormControl>
            <Input type="text" placeholder="shadcn" v-bind="componentField" />
          </FormControl>
          <FormDescription>
            This is your public display name.
          </FormDescription>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField v-slot="{ componentField }" name="password">
        <FormItem>
          <FormLabel>Password</FormLabel>
          <FormControl>
            <Input type="password" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <div class="!mt-8">
        <Button type="submit" class="w-full">
          Log in
        </Button>
      </div>
      <p class="text-red-500 text-center">{{ error }}</p>
    </form>
  </main>
</template>

<script lang="ts" setup>

definePageMeta({
  layout: 'auth',
})

import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'

const formSchema = toTypedSchema(z.object({
  username: z.string().min(2).max(50),
  password: z.string().min(2).max(50),
}))

const { handleSubmit } = useForm({
  validationSchema: formSchema,
})
const error = ref<string | null>(null);

const onSubmit = handleSubmit(async (values) => {
  try {
    await $fetch("/api/login", {
      method: "POST",
      body: values
    });
    await navigateTo("/");
  } catch (err: any) {
    error.value = err.data?.message ?? null;
  }
})

</script>
