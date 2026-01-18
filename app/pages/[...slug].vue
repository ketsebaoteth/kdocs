<script setup lang="ts">
const route = useRoute()
</script>


<template>
  <div class="bg-background h-fit">
    <Nav />
    <div class="flex pt-10">
      <Sidebar />
      <Mdview :path="route.path" />
    </div>
  </div>
</template>
