<template>
  <Select :model-value="modelValue" @update:model-value="changeValue">
    <SelectTrigger class="h-8">
      <SelectValue :placeholder="value" />
    </SelectTrigger>
    <SelectContent side="top">
      <SelectItem v-for="item in ['pending', 'processing', 'completed']" :key="item" :value="`${item}`">
        {{ item }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>
<script setup>
const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modeValue'])

function changeValue(value) {
  emit('update:modelValue', value)
}
</script>
