<script setup lang="ts">
import { ref, inject, onBeforeMount, computed } from 'vue'

const props = defineProps<{
  label: string
}>()

const activeTab = inject<Ref<number>>('activeTab')!
const registerTab = inject<(label: string) => number>('registerTab')!

const index = ref(-1)

onBeforeMount(() => {
  index.value = registerTab(props.label)
})

const isActive = computed(() => activeTab.value === index.value)
</script>

<template>
  <div v-show="isActive">
    <slot />
  </div>
</template>
