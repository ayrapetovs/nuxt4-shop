<template>
	<div>
		<div class="account">
			<div class="account__title">
				<h1>Мой аккаунт</h1>
			</div>
			<div class="account__body">
				<UITheButton @click="logout" color="ghost">Выход</UITheButton>

				<div class="account-orders">
					<div class="account-orders__title">
						<h2>Заказы</h2>
					</div>

					<div class="account-orders__list">
						<div v-for="item in orders" :key="item.id" class="account-order">
							<div class="account-order__number">{{ item.id }}</div>
							<div class="account-order__date">{{ item.date }}</div>
							<div class="account-order__status">{{ item.status }}</div>
							<div class="account-order__total">$ {{ item.total }}</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
const config = useRuntimeConfig();
const API_URL = config.public.apiurl;
const useAuth = useAuthStore();
definePageMeta({
	middleware: 'auth',
});

const userId = useAuth.user?.id;

const { data: orders } = await useFetch(`${API_URL}/orders`, {
	query: {
		userId,
	},
});

console.log(orders.value);

const logout = () => {
	useAuth.logout();
	navigateTo('/auth/login');
};
</script>

<style lang="scss" scoped>
.account-orders {
	&__title {
		font-weight: 400;
		font-size: 20px;
		line-height: 130%;
		color: #000;
		padding-bottom: 35px;
		border-bottom: 1px solid #707070;
	}
	// .account-orders__list

	&__list {
		display: flex;
		flex-direction: column;
	}
}
.account-order {
	display: flex;
	align-items: center;
	gap: 20px;
	padding: 20px 0;
	font-weight: 400;
	font-size: 16px;
	line-height: 169%;
	color: #707070;

	& > * {
		flex: 1 1;
	}

	// .account-order__number

	&__number {
	}

	// .account-order__date

	&__date {
	}

	// .account-order__status

	&__status {
	}

	// .account-order__total

	&__total {
	}
}
</style>
