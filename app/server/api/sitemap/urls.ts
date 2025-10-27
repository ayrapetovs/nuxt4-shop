import type { SitemapUrlInput } from '@nuxtjs/sitemap';
import type { Product } from '~/interfaces/product.interface';

export default defineSitemapEventHandler(async () => {
	const config = useRuntimeConfig();
	const API_URL = config.public.apiurl;

	const products = await $fetch<Product>(`${API_URL}/products`);

	const pages = products.map((p) => ({
		loc: `/catalog/${p.id}`,
		changefreq: 'daily',
		priority: 0.7,
	})) satisfies SitemapUrlInput[];

	return pages;
});
