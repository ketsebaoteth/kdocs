<script setup lang="ts">
defineProps<{
  toc: {
    links?: Array<{
      id: string
      depth: number
      text: string
    }>
  }
}>()
</script>

<template>
  <nav v-if="toc?.links?.length" class="text-sm fixed ">
    <p class="mb-2  font-bold">On this page</p>

    <ul class="space-y-4">
      <li
        v-for="link in toc.links"
        :key="link.id"
        :style="{ paddingLeft: `${(link.depth - 2) * 0.75}rem` }"
      >
        <a
          :href="`#${link.id}`"
          class="hover:text-primary"
        >
          {{ link.text }}
        </a>
      </li>
    </ul>
  </nav>
</template>
