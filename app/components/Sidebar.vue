<script setup lang="ts">
const { data: navigation } = await useAsyncData('docs-navigation', () => {
  return queryCollectionNavigation('content')
})
</script>

<template>
  <aside class="w-80  h-screen fixed border-r p-5 flex flex-col  gap-2">
    <Input placeholder="Search Categories" class="mb-3" />

    <ul v-if="navigation">
      <TreeNode v-for="node in navigation" :key="node.path" :node="node" :level="0" />
    </ul>
  </aside>
</template>
