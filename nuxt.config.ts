// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@hdevplus/connector-nuxt3'],
  runtimeConfig: {
    secureKey: process.env.HDP_SECURE_KEY,
    public: {
      apiUrl: process.env.NUXT_PUBLIC_HDP_API_URL
    }
  }
})
