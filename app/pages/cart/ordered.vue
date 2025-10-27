<template>
	<div>
		<div class="ordered">
			<div class="ordered__title">
				<Icon name="icons:check" size="20px" />
				Мы получили ваш заказ
			</div>

			<div class="ordered__body">
				<div v-if="pending">Загружаем данные...</div>
				<div v-else-if="error">Ошибка при загрузке заказа</div>
				<div v-else-if="order" class="ordered-info">
					<div class="ordered-info__main">
						<p><strong>Имя:</strong> {{ order.name }}</p>
						<p><strong>Адрес доставки:</strong> {{ order.address }}</p>
						<p><strong>Дата:</strong> {{ order.date }}</p>
						<p><strong>Итог:</strong> ${{ order.total }}</p>
					</div>

					<div class="ordered-info__items">
						<h3>Товары в заказе:</h3>
						<ul>
							<li v-for="item in order.items" :key="item.productId" class="ordered-item">
								<div>{{ item.productName }} — {{ item.quantity }} шт × ${{ item.price }}</div>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
const route = useRoute();
const config = useRuntimeConfig();
const API_URL = config.public.apiurl;
const orderId = route.query.id;

const { data: order, error, pending } = await useFetch(`${API_URL}/orders/${orderId}`);
</script>

<style lang="scss" scoped>

.ordered {
	&__title {
		margin-bottom: 40px;
	}
}


.ordered-info {
	display: flex;
	align-items: flex-start;
	gap: 100px;
	// .ordered-info__main

	&__main {
		flex: 1 1 45%;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	// .ordered-info__items

	&__items {
		display: flex;
		align-items: flex-start;
		flex-direction: column;
		gap: 20px;
		flex: 1 1 45%;

		ul {
			display: flex;
			flex-direction: column;
			gap: 10px;
		}
	}
}
.ordered-item {
}
</style>
