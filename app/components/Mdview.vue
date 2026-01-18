<script setup lang="ts">
const props = defineProps<{
  path: string
}>()

const { data: page } = await useAsyncData(
  () => `content:${props.path}`, 
  () => queryCollection('content').path(props.path).first()
)

useSeoMeta({
  title: page.value?.title,
  description: page.value?.description,
})
</script>


<template>
  <div class="flex w-full min-h-screen p-10 pl-96">
    <!-- Markdown -->
    <div class="flex-1 text-white mdcontent">
      <ContentRenderer v-if="page" :value="page" />
      <div v-else>Page not found</div>
    </div>

    <!-- TOC -->
    <aside class="w-80 shrink-0 pr-6">
      <PageTok :toc="page?.body?.toc" />
    </aside>
  </div>
</template>


<style lang="css">

@reference "tailwindcss";

.mdcontent {
  max-width: 75ch;
  margin-inline: auto;

  @apply
    text-[19.5px]
    leading-7
    text-[hsl(var(--color-foreground))]
}
.mdcontent h1 > a,
.mdcontent h2 > a,
.mdcontent h3 > a,
.mdcontent h4 > a,
.mdcontent h5 > a,
.mdcontent h6 > a {
  @apply no-underline text-inherit;
}

.mdcontent p {
  @apply
    my-4
    text-[hsl(var(--muted-foreground))];
}

.mdcontent h1 {
  @apply
    mt-10 mb-6
    text-3xl font-semibold tracking-tight
    text-[hsl(var(--foreground))];
}

.mdcontent h2 {
  @apply
    mt-10 mb-4
    text-2xl font-semibold tracking-tight
    text-[hsl(var(--foreground))];
}

.mdcontent h3 {
  @apply
    mt-8 mb-3
    text-xl font-semibold
    text-[hsl(var(--foreground))];
}

.mdcontent h4 {
  @apply
    mt-6 mb-2
    text-lg font-medium
    text-[hsl(var(--foreground))];
}

.mdcontent h2 {
  @apply
    border-b
    border-[hsl(var(--border))]
    pb-2;
}



.mdcontent a {
  @apply
    font-medium
    underline underline-offset-4
    text-[hsl(var(--primary))]
    decoration-[hsl(var(--primary)/0.4)]
    transition-colors;
}

.mdcontent a:hover {
  @apply decoration-[hsl(var(--primary)/0.8)];
}


.mdcontent ul {
  @apply my-4 ml-6 list-disc;
}

.mdcontent ol {
  @apply my-4 ml-6 list-decimal;
}

.mdcontent li {
  @apply my-1 text-[hsl(var(--muted-foreground))];
}

.mdcontent code:not(pre code) {
  @apply
    rounded-md
    px-1.5 py-0.5
    text-sm
    font-medium
    bg-[hsl(var(--muted))]
    text-[hsl(var(--foreground))];
}

.mdcontent pre {
  @apply
    my-6
    rounded-xl
    border
    bg-[hsl(var(--bg-background))]!
    p-4
    text-sm
    overflow-x-auto;
}

.mdcontent pre code {
  @apply bg-transparent p-0 text-inherit;
}

.mdcontent blockquote {
  @apply
    my-6
    border-l-4
    pl-4
    italic
    text-[hsl(var(--muted-foreground))]
    border-[hsl(var(--border))];
}

.mdcontent hr {
  @apply
    my-10
    border-[hsl(var(--border))];
}

.mdcontent table {
  @apply
    my-6
    w-full
    border-collapse
    text-sm;
}

.mdcontent th {
  @apply
    border
    border-[hsl(var(--border))]
    bg-[hsl(var(--muted))]
    px-3 py-2
    text-left
    font-medium
    text-[hsl(var(--foreground))];
}

.mdcontent td {
  @apply
    border
    border-[hsl(var(--border))]
    px-3 py-2
    text-[hsl(var(--muted-foreground))];
}

/* Images */
.mdcontent img {
  @apply
    my-6
    rounded-xl
    border
    border-[hsl(var(--border))];
}
</style>

