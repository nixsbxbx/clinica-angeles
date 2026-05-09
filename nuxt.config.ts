export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    '@nuxt/ui',
    '@pinia/nuxt',
  ],

  // Variables de entorno disponibles en server/
  runtimeConfig: {
    supabaseServiceKey: '',      // solo servidor
    resendApiKey: '',
    stripeSecretKey: '',
    facturapiKey: '',
    twilioSid: '',
    twilioToken: '',

    // Variables disponibles también en cliente
    public: {
      supabaseUrl: '',
      supabaseAnonKey: '',
    }
  },

  // CSS global
  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true           // TypeScript estricto siempre
  }
})