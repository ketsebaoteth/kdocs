vim: noai nocin nosi inde= ts=2 sw=2 et
<script setup lang="ts">
import { Copy, Check } from 'lucide-vue-next'
import { ref } from 'vue'

const props = defineProps({
  code: { type: String, default: '' },
  language: { type: String, default: null },
  filename: { type: String, default: null },
  class: { type: String, default: null }
})

const copied = ref(false)

const copyCode = async () => {
  await navigator.clipboard.writeText(props.code)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <div class="group relative my-6 bg-foreground/2 overflow-hidden rounded-xl border">
    <div class="flex h-10 items-center justify-between border-b px-4">
      <span class="text-[11px] font-mono tracking-wider text-zinc-500 uppercase">
        {{ filename || language || 'code' }}
      </span>
      <button @click="copyCode" class="text-zinc-400 hover:text-white transition-colors">
        <Check v-if="copied" class="size-3.5 text-emerald-400" />
        <Copy v-else class="size-3.5" />
      </button>
    </div>
    <!-- prettier-ignore -->
    <pre :class="[props.class, 'p-4 overflow-x-auto text-sm leading-relaxed custom-scrollbar']"><slot /></pre>
  </div>
</template>

<style scoped>
pre {
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  margin: 0;
  border: none;
}

.custom-scrollbar::-webkit-scrollbar {
  height: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}
</style>
