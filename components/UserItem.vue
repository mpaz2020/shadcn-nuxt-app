<template>
    <AlertDialog>
        <AlertDialogTrigger as-child>
            <div
                class="m-2 p-2 rounded justify-start items-center gap-2 flex border cursor-pointer hover:bg-neutral-50 transition">
                <div class="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center font-bold text-white ">
                    {{ user?.name[0] }}
                </div>
                <div>
                    <p class="text-black dark:text-white text-sm  font-bold mb-0 leading-1">{{ user?.name
                        }}</p>
                    <p class="m-0 text-xs">{{ user?.role.name }}</p>
                </div>
                <div>
                    <Icon size="50" class="w-4 h-4" name="mdi:logout" />
                </div>
            </div>
        </AlertDialogTrigger>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Desea cerrar sesión?</AlertDialogTitle>
                <AlertDialogDescription>
                    Esta acción eliminará la sesión actual en el sistema y sera redirigido al inicio.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction @click="logout">Continue</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>


</template>

<script setup>
const user = useAuthenticatedUser();

async function logout() {
    await $fetch("/api/logout", {
        method: "POST"
    });
    await navigateTo("/login");
}
</script>