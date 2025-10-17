<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core';

const route = useRoute();
const router = useRouter();
const category_id = ref(route.query.category_id?.toString() ?? '');
const q = ref(route.query.q?.toString() ?? '');
const discount_gte = ref(route.query.discount_gte == '1');

interface Category {
	id: number;
	name: string;
	alias: string;
}

interface GetCategoriesResponse {
	categories: Category[];
}

watch([category_id, q, discount_gte], () => {
	changeRoute(category_id, q, discount_gte);
});

const changeRoute = useDebounceFn((category_id, q, discount_gte) => {
	router.replace({
		query: {
			category_id: category_id.value || undefined,
			q: q.value || undefined,
			discount_gte: discount_gte.value ? 1 : undefined,
		},
	});
}, 1000);

const query = computed(() => ({
	q: route.query.q || undefined,
	category_id: route.query.category_id || undefined,
	discount_gte: route.query.discount_gte || undefined,
}));

const selectDefault = {
	value: '',
	label: 'Категории',
};

const { data } = await useFetch<GetCategoriesResponse>('http://localhost:3002/categories');

const categoriesSelect = computed(() => {
	return data.value
		? data.value
				.map((c) => ({
					value: c.id.toString(),
					label: c.name,
				}))
				.concat(selectDefault)
		: [selectDefault];
});

const { data: productData } = await useFetch('http://localhost:3002/products', {
	key: 'get-products',
	query,
});


</script>

<template>
	<div>
		<h1 class="title">Каталог товаров</h1>
		<div class="catalog">
			<div class="filter">
				<div class="search-wrapper">
					<UITheInput v-model="q" variant="gray" placeholder="Поиск" />
					<Icon name="icons:search" size="16px" />
				</div>
				<UITheSelect v-model="category_id" :options="categoriesSelect" />
				<TheSwitcher v-model="discount_gte" name="Со скидкой" id="1" />
			</div>
			<div class="catalog-list">
				<ProductCard v-for="product in productData" :key="product.id" v-bind="product" />
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.catalog {
	display: flex;
	align-items: flex-start;
	gap: 30px;
	flex-wrap: wrap;
	margin-top: 30px;
}

.filter {
	flex: 0 1 261px;
	display: flex;
	flex-direction: column;
	gap: 30px;
}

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

.search-wrapper {
	position: relative;
	width: 100%;

	span {
		position: absolute;
		right: 10px;
		top: 50%;
		transform: translateY(-50%);
	}
}
</style>
