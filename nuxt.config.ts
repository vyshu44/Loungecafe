// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/image', '@nuxt/icon'],
  app: {
    head: {
      link: [
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Playfair+Display&display=swap",
        }
      ]
    }
  },
  runtimeConfig: {
    public: {
      mode: process.env.APP_MODE || 'development', 
      apiBaseUrl: process.env.API_URL || 'https://localhost:5011/api/Data/',
    }
  }
});
