<script setup lang="ts">
import { Form, Field } from 'vee-validate';
import * as yup from 'yup';

const cart = useCartStore();
const auth = useCookie<{ token: string }>('auth');
const config = useRuntimeConfig();
const API_URL = config.public.apiurl;
const authStore = useAuthStore();

const schema = yup.object({
	email: yup.string().email('Введите корректный email'),
	password: yup.string().min(6, 'Минимум 6 символов'),
	address: yup.string().required('Введите адрес доставки'),
	name: yup.string().required('Введите имя'),
});

const onSubmit = async (values: any) => {
	try {
		if (!cart.items.length) {
			console.log('Пустая корзина');
			return;
		}

		let userId = authStore.user?.id;
		if (!userId) {
			const data = await $fetch<RegisterResponse>(`${API_URL}/register`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: {
					email: values.email,
					password: values.password,
					name: values.name,
				},
			});

			authStore.setToken(data.accessToken);
			authStore.setUser(data.user);
			userId = data.user.id;
		}

		const newOrder = {
			userId,
			date: new Date().toISOString().split('T')[0],
			status: 'Создан',
			total: cart.totalPrice,
			address: values.address,
			name: values.name,
			items: cart.items.map((item) => ({
				productId: item.id,
				productName: item.name,
				price: item.price,
				quantity: item.quantity,
			})),
		};

		const createdOrder = await $fetch(`${API_URL}/orders`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${auth.value?.token}`,
			},
			body: newOrder,
		});

		navigateTo(`/cart/ordered?id=${createdOrder.id}`);
		cart.clearCart();
	} catch (error) {
		console.error('Ошибка', error);
	}
};
</script>

<template>
	<section class="cart">
		<div class="cart__inner">
			<div class="cart-title">
				<h2>Корзина ({{ cart.totalQuantity }} товаров)</h2>
			</div>

			<div class="cart__body">
				<div class="cart-items">
					<span class="cart-clear" @click="cart.clearCart()" :disabled="cart.items.length === 0">
						Очистить корзину
					</span>
					<ul>
						<li v-for="item in cart.items" :key="item.id" class="cart-item">
							<div class="cart-item__info">
								<NuxtImg :src="item.image" />
								<div>
									<div class="cart-item__title">
										{{ item.name }}
									</div>
									<div class="price">$ {{ item.price }}</div>
								</div>
							</div>

							<div class="cart-item__activities">
								<QuantityControl :product-id="item.id" />

								<Icon @click="cart.removeFromCart(item.id)" name="icons:close" size="20px" />
							</div>
						</li>
					</ul>
				</div>
				<Form class="cart-form" :validation-schema="schema" @submit="onSubmit">
					<div class="cart-form__fields">
						<Field v-if="!auth?.token" name="email" v-slot="{ field, errorMessage }">
							<UITheInput v-bind="field" variant="gray" placeholder="Email" type="email" />
							<span class="error">{{ errorMessage }}</span>
						</Field>

						<Field v-if="!auth?.token" name="password" v-slot="{ field, errorMessage }">
							<UITheInput v-bind="field" variant="gray" type="password" placeholder="Пароль" />
							<span class="error">{{ errorMessage }}</span>
						</Field>

						<Field name="address" v-slot="{ field, errorMessage }">
							<UITheInput v-bind="field" variant="gray" placeholder="Адрес доставки" />
							<span class="error">{{ errorMessage }}</span>
						</Field>

						<Field name="name" v-slot="{ field, errorMessage }">
							<UITheInput v-bind="field" variant="gray" placeholder="Имя" />
							<span class="error">{{ errorMessage }}</span>
						</Field>
					</div>

					<div class="cart-info">
						<span>Итог</span>
						<p v-if="cart.items.length" class="cart-info__price">
							Стоимость <span>$ {{ cart.totalPrice }}</span>
						</p>
						<p v-else>Корзина пуста</p>
					</div>

					<UITheButton color="primary" class="cart-form__btn" type="submit"> Оплатить </UITheButton>
				</Form>
			</div>
		</div>
	</section>
</template>

<style scoped lang="scss">
.cart-clear {
	text-align: right;
	display: block;
	margin-bottom: 30px;
	cursor: pointer;
	transition: 0.3s ease;

	&:hover {
		color: var(--accent);
	}
}
.cart {
	// .cart__body
	&__body {
		display: flex;
		align-items: flex-start;
		gap: 80px;
		justify-content: space-between;
	}
}
.cart-title {
	font-weight: 500;
	font-size: 33px;
	line-height: 130%;
	text-align: center;
	color: #000;
	margin-bottom: 60px;
}
.cart-items {
	flex: 0 1 580rem;
}
.cart-form {
	flex: 0 1 460rem;
	// .cart-form__fields

	&__fields {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	&__btn {
		width: 100%;
		margin-top: 24px;
	}
}
.cart-info {
	display: flex;
	flex-direction: column;
	gap: 16px;
	padding: 20px;
	background: #efefef;
	border-radius: 4px;
	margin-top: 48px;

	& > span {
		display: block;
		font-weight: 400;
		font-size: 26px;
		line-height: 96%;
		color: #000;
		padding-bottom: 20px;
		border-bottom: 1px solid #d8d8d8;
	}

	&__price {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		flex: 1 1;
		font-weight: 700;
		font-size: 16px;
		color: #000;
	}
}

.cart-item {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 50px;

	&__title {
		font-weight: 400;
		font-size: 20px;
		line-height: 130%;
		color: #000;
	}

	.price {
		font-weight: 400;
		font-size: 16px;
		line-height: 169%;
		color: #a18a68;
	}

	// .cart-item__info

	&__info {
		display: flex;
		align-items: flex-start;
		gap: 40px;

		& > div {
			display: flex;
			flex-direction: column;
			gap: 10px;
		}

		img {
			flex: 0 0 136px;
			aspect-ratio: 136/136;
			border-radius: 4px;
			overflow: hidden;
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
	}

	// .cart-item__activities

	&__activities {
		display: flex;
		align-items: flex-start;
		gap: 50px;
	}
}
</style>
