// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts', '@nuxt/icon', '@nuxt/image', '@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  fonts: {
    families: [{ name: 'Inter', provider: 'google' }],
  },
  components: [
    {
      path: '~/shared/ui',
      pathPrefix: false,
    },
    {
      path: '~/features',
      pathPrefix: false,
    },
    {
      path: '~/widgets',
      pathPrefix: false,
    },
  ],
  // GitHub Pages configuration - чистая статика
  ssr: false,
  nitro: {
    prerender: {
      routes: ['/'],
      crawlLinks: true,
    },
  },
  app: {
    baseURL:
      process.env.NUXT_APP_BASE_URL ||
      (process.env.NODE_ENV === 'production' ? '/landing/' : '/'),
    buildAssetsDir:
      process.env.NODE_ENV === 'production' ? '/landing/_nuxt/' : '/_nuxt/',
  },
});
