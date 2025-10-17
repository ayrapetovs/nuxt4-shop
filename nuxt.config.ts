export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},
    routeRules: {
        '/about': {prerender: true},
        '/': {swr: false},
        // '/catalog/**': { swr: 3600 },
    },
    runtimeConfig: {
        token: '',
        public: {
            apiurl: '',
            imageurl: '',
        },
    },
    app: {
        pageTransition: {
            name: 'page',
            mode: 'out-in',
        },
    },
    components: [
        {
            path: '~/components',
        },
    ],
    icon: {
        customCollections: [
            {
                prefix: 'icons',
                dir: './app/assets/icons',
            },
        ],
    },

    modules: [
      '@nuxt/eslint',
      '@nuxt/fonts',
      '@nuxt/image',
      '@nuxt/scripts',
      '@nuxt/icon',
      '@pinia/nuxt',
      'pinia-plugin-persistedstate/nuxt',
      'nuxt-swiper',
    ],
});