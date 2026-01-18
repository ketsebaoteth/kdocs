<script setup lang="ts">
import { ref, onMounted } from 'vue'

const themes = ref<string[]>([])
const selectedTheme = ref<string>('dark-navy')

function setTheme(theme: string) {
  selectedTheme.value = theme
  document.documentElement.setAttribute('data-theme', theme)
  localStorage.setItem('theme', theme)
}

onMounted(() => {
  const cssThemes = getComputedStyle(document.documentElement)
    .getPropertyValue('--available-themes')
    .split(',')
    .map(t => t.trim())
    .filter(Boolean)

  themes.value = cssThemes

  const saved = localStorage.getItem('theme')
  if (saved && themes.value.includes(saved)) {
    setTheme(saved)
  } else {
    setTheme(themes.value[0])
  }
})
</script>

<template>
  <div class="w-full h-12 fixed flex items-center px-5 border-b bg-background text-foreground">
    <span class="font-semibold">Docs.k</span>

    <div class="ml-auto flex gap-3">
      <Input class="h-8" placeholder="Search"/>
      <div class="flex place-items-center gap-1">
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="ghost" size="sm">
            {{ selectedTheme.replace('-', ' ') }}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Themes</DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuItem
            v-for="theme in themes"
            :key="theme"
            @click="setTheme(theme)"
          >
            {{ theme.replace('-', ' ') }}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

    </div>
    </div>
  </div>
</template>

