<script setup lang="ts">
import { ref, provide } from 'vue'

const active = ref(0)
const tabs = ref<string[]>([])

provide('registerTab', (label: string) => {
  const index = tabs.value.length
  tabs.value.push(label)
  return index
})
provide('activeTab', active)
</script>

<template>
  <div class="my-6 overflow-hidden rounded-xl border bg-background">
    <!-- Tab Buttons -->
    <div class="flex items-center border-b bg-muted/30 px-2 pt-2 gap-1">
      <button
        v-for="(label, i) in tabs"
        :key="i"
        @click="active = i"
        class="px-3 py-1.5 text-xs font-mono rounded-t-md border-t border-x transition-all"
        :class="{
          'bg-background border-border -mb-px': active === i,
          'border-transparent text-muted-foreground hover:text-foreground': active !== i
        }"
      >
        {{ label }}
      </button>
    </div>

    <div class="relative bg-background">
      <slot />
    </div>
  </div>
</template>

<style scoped>
:deep(.group.relative.my-6 > .flex.h-10) {
  display: none !important;
}

:deep(.group.relative.my-6) {
  margin: 0 !important;
  border: none !important;
  background: transparent !important;
  border-radius: 0 !important;
}

:deep(pre) {
  padding: 1.25rem !important;
}
</style>
