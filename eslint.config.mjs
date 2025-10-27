// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    'no-undef': 'off',
  },
  languageOptions: {
    globals: {
      defineNuxtConfig: 'readonly',
      useRouter: 'readonly',
      useRoute: 'readonly',
      useRuntimeConfig: 'readonly',
      ref: 'readonly',
      computed: 'readonly',
      watch: 'readonly',
      useFetch: 'readonly',
    },
  },
}

)
