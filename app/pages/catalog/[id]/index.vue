<script setup lang="ts">
const route = useRoute();
const { data: productData } = await useFetch<Product>(
	`http://localhost:3002/products/${route.params.id}`,
);
const product = productData.value;
const activeTab = ref('desc');
const cart = useCartStore();

const cartItem = computed(() => cart.items.find((item) => item.id === product.id));

function addProductToCart() {
	cart.addToCart({
		id: product.id,
		name: product.name,
		price: product.price,
		quantity: 1,
		image: product.images[0],
	});
}

function handleReviewSubmitted(newReview) {
	if (!product.value.reviews) product.value.reviews = [];
	product.value.reviews.push(newReview);
}

const tabs = [
	{ key: 'desc', label: 'Описание' },
	{ key: 'reviews', label: 'Отзывы'},
];

</script>

<template>
	<div>
		<section class="product-detail">
			<div class="product-detail__inner">
				<div class="product-detail__slider">
					<ClientOnly>
						<ProductTheGallery :gallery="product.images" />
					</ClientOnly>
				</div>
				<div class="product-detail__info">
					<h2>{{ product.name }}</h2>

					<div class="price">$ {{ product.price }}</div>

					<div class="product-detail__reviews">
						<div class="product-rating">
							<Icon name="icons:star-black" size="18px" />
							<Icon name="icons:star-black" size="18px" />
							<Icon name="icons:star-black" size="18px" />
							<Icon name="icons:star" size="18px" />
							<Icon name="icons:star" size="18px" />
						</div>

						<span>2 отзыва</span>
					</div>

					<div class="product-detail__cart">
						<Transition name="fade" mode="out-in">
							<UITheButton v-if="!cartItem" color="ghost" @click="addProductToCart"
								>Добавить в корзину
							</UITheButton>
							<QuantityControl v-else :product-id="product.id" />
						</Transition>
					</div>

					<div class="product-detail__favorite">
						<AddFavorite :id="product.id" :is-show="true" class="detail-favorite" />
					</div>

					<p>
						{{ product.short_description }}
					</p>

					<div class="product-detail__category">
						Категория:
						<span>{{ product.category.name }}</span>
					</div>
				</div>
			</div>
		</section>
		<section class="product-desc">
			<div class="product-desc__inner">
				<div class="product-tabs">
					<!-- Заголовки табов -->
					<ul class="product-tabs__head">
						<li
							v-for="tab in tabs"
							:key="tab.key"
							:class="{ active: activeTab === tab.key }"
							@click="activeTab = tab.key"
						>
							{{ tab.label }}
						</li>
					</ul>
				</div>

				<div class="product-tabs__body">
					<!-- Вкладка "Описание" -->
					<div v-show="activeTab === 'desc'" class="product-tab">
						<div class="product-tab__inner detail-text">
							<p>{{ product.long_description }}</p>
						</div>
					</div>

					<!-- Вкладка "Отзывы" -->
					<div v-show="activeTab === 'reviews'" class="product-tab">
						<div class="product-tab__inner">
							<div class="reviews">
								<div class="reviews-list">
									<div class="review-item" v-for="review in product.reviews" :key="review.id">
										<div class="review-item__head">
											<span>{{ review.author }}</span>
											<date>{{ review.date }}</date>
										</div>
										<div class="product-rating">
											<Icon name="icons:star-black" size="18px" v-for="n in 3" :key="'f' + n" />
											<Icon name="icons:star" size="18px" v-for="n in 2" :key="'e' + n" />
										</div>
										<div class="review-item__body">
											<p>{{ review.text }}</p>
										</div>
									</div>
								</div>

								<!-- Форма отзывов -->
								<div class="reviews-form">
									<FormsReviewsFrom @review-submitted="handleReviewSubmitted" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	</div>
</template>

<style scoped lang="scss">
.product-detail {
	&__inner {
		display: flex;
		align-items: flex-start;
		gap: 60px;
		flex-wrap: wrap;

		h2 {
			font-size: 26px;
			line-height: 135%;
			color: #000;
		}

		.price {
			font-weight: 500;
			font-size: 20px;
			line-height: 130%;
			text-transform: capitalize;
			color: #a18a68;
		}
	}

	&__reviews {
		display: flex;
		align-items: center;
		gap: 24px;
		margin-top: 40px;

		span {
			font-weight: 400;
			font-size: 16px;
			line-height: 169%;
			color: #707070;
		}
	}

	&__info {
		flex: 0 1 486px;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	&__slider {
		max-width: 100%;
		width: 100%;
		overflow: hidden;
		flex: 0 1 700px;
		display: flex;
		align-items: stretch;
		gap: 40px;
	}

	&__category {
		display: flex;
		align-items: center;
		gap: 10px;
		font-weight: 400;
		font-size: 16px;
		line-height: 169%;
		color: #000;

		span {
			color: #707070;
		}
	}
}

.product-rating {
	display: flex;
	align-items: center;
	gap: 10px;
}

.product-desc {
	margin-top: 80px;
	// .product-desc__inner
}
.product-tabs {
	// .product-tabs__head

	&__head {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 80px;
		border-bottom: 1px solid #d8d8d8;
		width: 100%;
		margin-bottom: 40px;

		li {
			font-weight: 400;
			font-size: 20px;
			line-height: 130%;
			color: #707070;
			padding-bottom: 35px;
			cursor: pointer;
			border-bottom: 2px solid transparent;
			transition: 0.2s;

			&.active {
				border-color: #000;
				font-weight: 600;
			}
		}
	}

	// .product-tabs__body

	&__body {
	}
}
.product-tab {
	// .product-tab__inner

	&__inner {
	}
}
.detail-text {
}
.reviews {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 85px;
}
.reviews-list {
	flex: 1 1 40%;
	display: flex;
	flex-direction: column;
	gap: 24px;
}
.review-item {
	display: flex;
	flex-direction: column;
	gap: 16px;
	padding-bottom: 40px;

	&:not(:last-child) {
		border-bottom: 1px solid #d8d8d8;
	}
	// .review-item__head

	&__head {
		display: flex;
		align-items: flex-end;
		gap: 20px;

		span {
			font-weight: 400;
			font-size: 20px;
			line-height: 130%;
			color: #000;
		}

		date {
			font-weight: 400;
			font-size: 14px;
			line-height: 157%;
			color: #707070;
		}
	}

	// .review-item__body

	&__body {
	}
}
.product-rating {
}
.reviews-form {
	flex: 1 1 40%;
}
</style>
