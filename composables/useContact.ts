const current = ref(null)
const data = ref([])
export const useContact = () => {

  async function getData() {
    const res = await $fetch('/api/v1/users')
    data.value = res
    return res
  }


  return {
    current,
    data,
    getData
  }
}
