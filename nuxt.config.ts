import { sources } from './node_modules/@nuxtjs/sitemap/virtual.d';
export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	routeRules: {
		'/about': { prerender: true },
		'/': { swr: false },
		'/catalog': {
			sitemap: {
				changefreq: 'daily',
			},
		},
	},
	runtimeConfig: {
		token: '',
		public: {
			apiurl: process.env.NUXT_PUBLIC_APIURL || 'http://localhost:3002',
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
	sitemap: {
		// sources: ['/api/sitemap/urls'],
		defaults: {
			lastmod: new Date().toISOString(),
			priority: 0.5,
			changefreq: 'weekly',
		},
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
		'@nuxtjs/sitemap',
	],
});
