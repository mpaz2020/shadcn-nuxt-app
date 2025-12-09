const current = ref<any>(null)
const data = ref<any>([])
export const useTransaction = () => {

  // async function getData() {
  //   const res = await $fetch('/api/v1/users')
  //   data.value = res
  //   return res
  // }


  return {
    current,
    data
  }
}
