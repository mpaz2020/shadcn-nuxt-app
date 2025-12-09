const loading = ref(false)
const open = ref(false)
export default function useHelpers() {
    return {
        loading,
        open,
    }
}