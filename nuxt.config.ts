import tailwindcss from "@tailwindcss/vite"

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: [
    '~/assets/css/main.css',
    '@shikijs/twoslash/style-rich.css',
  ],

  vite: {
    plugins: [tailwindcss()]
  },
  shadcn: {
    /**
     * Prefix for all the imported component.
     * @default "Ui"
     */
    prefix: '',
    /**
     * Directory that the component lives in.
     * Will respect the Nuxt aliases.
     * @link https://nuxt.com/docs/api/nuxt-config#alias
     * @default "@/components/ui"
     */
    componentDir: '@/components/ui'
  },
  mdc: {
    highlight: {
      theme: "tokyo-night",
      langs: ['ts', 'js', 'rust'],
    }
  },

  content: {
    experimental: {
      nativeSqlite: true
    },

  },
  // nitro: {
  //   prerender: {
  //     crawlLinks: true,  // Auto-discover routes
  //   },
  // },

  devtools: { enabled: true },
  modules: ["@nuxt/content", 'shadcn-nuxt', "@nuxt/fonts"]
})
