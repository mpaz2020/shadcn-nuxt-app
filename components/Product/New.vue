<script setup>
import useHelpers from '~/composables/useHelper';

const { loading, open } = useHelpers()
function createNewProduct() {
    try {
        loading.value = true

    } catch (error) {

    }
    finally {
        loading.value = false
        open.value = false
    }
}
</script>

<template>
    <AlertDialog :open="open">
        <AlertDialogTrigger>
            <Button @click="open = true">Add a new product</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>
                    Create a new product
                </AlertDialogTitle>
                <AlertDialogDescription>
                    <Input placeholder="Product name" />
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel @click="open = false">Cancel</AlertDialogCancel>
                <AlertDialogAction @click="createNewProduct">Create</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
</template>