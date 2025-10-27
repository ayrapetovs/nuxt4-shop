<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core';
import type { GetCategoriesResponse } from '~/interfaces/category.interface';
const config = useRuntimeConfig();
const API_URL = config.public.apiurl;

const route = useRoute();
const router = useRouter();
const category_id = ref(route.query.category_id?.toString() ?? '');
const q = ref(route.query.q?.toString() ?? '');
const discount_gte = ref(route.query.discount_gte == '1');
const page = ref(Number(route.query.page) || 1);
const limit = 6;
const total = ref(0);

watch([category_id, q, discount_gte, page], () => {
	changeRoute(category_id, q, discount_gte, page);
});

const changeRoute = useDebounceFn((category_id, q, discount_gte, page) => {
	router.push({
		query: {
			category_id: category_id.value || undefined,
			q: q.value || undefined,
			discount_gte: discount_gte.value ? 1 : undefined,
			page: page.value !== 1 ? page.value : undefined,
		},
	});
}, 500);

const query = computed(() => ({
	q: route.query.q || undefined,
	category_id: route.query.category_id || undefined,
	discount_gte: route.query.discount_gte || undefined,
	_page: page.value,
	_limit: limit,
}));

const selectDefault = {
	value: '',
	label: 'Категории',
};

const { data } = await useFetch<GetCategoriesResponse>(`${API_URL}/categories`);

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

const { data: productData } = await useFetch(`${API_URL}/products`, {
	key: 'get-products',
	query,
	onResponse({ response }) {
		const totalCount = response.headers.get('X-Total-Count');
		total.value = totalCount ? Number(totalCount) : 0;
	},
});

const totalPages = computed(() => Math.ceil(total.value / limit));

console.log(totalPages);
</script>

<template>
	<div>
		<h1 class="title">Каталог товаров</h1>
		<div class="catalog">
			<div class="catalog__inner">
				<div class="filter">
					<div class="search-wrapper">
						<UITheInput v-model="q" variant="gray" placeholder="Поиск" />
						<Icon name="icons:search" size="16px" />
					</div>
					<UITheSelect v-model="category_id" :options="categoriesSelect" />
					<TheSwitcher v-model="discount_gte" name="Со скидкой" id="1" />
				</div>

				<div class="catalog__body">
					<div class="catalog-list">
						<ProductCard v-for="product in productData" :key="product.id" v-bind="product" />
					</div>

					<div v-if="totalPages > 0" class="pagination">
						<button @click="page--" :disabled="page <= 1">Назад</button>
						<button
							v-for="n in totalPages"
							:key="n"
							@click="page = n"
							:class="{ active: page === n }"
						>
							{{ n }}
						</button>

						<button @click="page++" :disabled="page >= totalPages">Вперёд</button>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.catalog {
	margin-top: 30px;

	&__inner {
		display: flex;
		align-items: flex-start;
		gap: 30px;
		flex-wrap: wrap;
	}
	&__body {
		display: flex;
		flex-direction: column;
		flex: 1 1;
	}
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

.pagination {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 10px;
	margin-top: 40px;
}
</style>
