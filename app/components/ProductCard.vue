<script setup lang="ts">
interface Product {
	id: number;
	name: string;
	price: number;
	short_desc: string;
	long_desc: string;
	sku: string;
	discount: number;
	images: string[];
	category_id: number;
	category: Category;
	created_at: string;
	updated_at: string;
}

// Объявляем props с типом Product
const product = defineProps<Product>();

const isHovered = ref(false);


</script>

<template>
	<div class="product-card" @mouseenter="isHovered = true" @mouseleave="isHovered = false">
		<div class="product-card__header">
			<div class="labels">
				<div v-if="product.discount > 0" class="label">{{ product.discount }}%</div>
			</div>
			<AddFavorite :id="product.id" :is-show="isHovered" />

			<NuxtLink :to="`/catalog/${product.id}`">
				<img :src="`${product.images[0]}`" :alt="product.name" />
			</NuxtLink>
		</div>
		<NuxtLink :to="`/catalog/${product.id}`" class="product-card__desc">
			<h3>{{ product.name }}</h3>
			<div class="price">$ {{ product.price }}</div>
		</NuxtLink>

	</div>
</template>

<style lang="scss" scoped>
.product-card {
	display: flex;
	flex-direction: column;
	gap: 24px;
	text-decoration: none;

	&:hover {
		h3 {
			color: var(--accent);
		}
	}

	// .product-card__header

	&__header {
		position: relative;
		border-radius: 8px;
		overflow: hidden;

		a {
			display: flex;
		}

		img {
			aspect-ratio: 1/1;
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
	}

	// .product-card__desc

	&__desc {
		display: flex;
		flex-direction: column;
		gap: 16px;
		text-decoration: none;

		h3 {
			font-weight: 400;
			font-size: 20px;
			line-height: 130%;
			color: #000;
			transition: 0.3s ease;
		}
	}
}

.labels {
	position: absolute;
	left: 16px;
	top: 16px;
	display: flex;
	align-items: center;
	gap: 10px;
}

.label {
	height: 24px;
	display: flex;
	align-items: center;
	justify-content: center;
	font-weight: 400;
	font-size: 12px;
	line-height: 167%;
	color: #fff;
	background-color: var(--accent);
	border-radius: 4px;
	padding: 0 8px;
}

.price {
	font-weight: 500;
	font-size: 20px;
	line-height: 130%;
	text-transform: capitalize;
	color: #a18a68;
}
</style>
