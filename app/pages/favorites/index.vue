<script setup lang="ts">
const config = useRuntimeConfig();
const API_URL = config.public.apiurl;
const favoriteStore = useFavoritesStore();
const products = ref<Product[]>();
watchEffect(async () => {
	const data = await Promise.all(
		favoriteStore.favoriteIds.map((id) => {
			return $fetch<{ product: Product }>(`${API_URL}/products/${id}`);
		}),
	);
	products.value = data;
});
</script>

<template>
	<div>
		<div class="catalog-list">
			<ProductCard v-for="product in products" :key="product.id" v-bind="product" />
		</div>
	</div>
</template>

<style scoped lang="scss">
.catalog-list {
	display: flex;
	align-items: stretch;
	flex-wrap: wrap;
	gap: 70px 24px;
	width: 100%;
	flex: 1 1;

	.product-card {
		flex: 0 1 calc((100% - 48px) / 3);
	}
}
</style>
