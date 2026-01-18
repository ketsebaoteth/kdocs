<script setup lang="ts">
defineProps<{
  node: any
  level: number
}>()
</script>



<template>
  <li>
    <div
      class="flex items-center gap-2 py-1"
      :style="{ paddingLeft: `${level * 0.75}rem` }"
    >
      <NuxtLink
        v-if="node.path"
        :to="node.path"
        :class="[
          node.children?.length
            ? 'font-semibold'
            : 'font-normal text-muted-foreground hover:text-foreground'
        ]"
      >
        {{ node.title }}
      </NuxtLink>

      <span
        v-else
        :class="node.children?.length ? 'font-semibold' : 'font-normal'"
      >
        {{ node.title }}
      </span>
    </div>

    <ul v-if="node.children?.length">
      <TreeNode
        v-for="child in node.children"
        :key="child.path"
        :node="child"
        :level="level + 1"
      />
    </ul>
  </li>
</template>

