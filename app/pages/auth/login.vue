<script setup lang="ts">
const email = ref<string | undefined>('');
const password = ref<string | undefined>('');

const authStore = useAuthStore()

interface LoginResponse {
	token: string;
	user: User;
}

interface User {
	id: number;
	name: string;
	email: string;
	phone: string;
	delivery_address: string;
}

async function login() {
	const data = await $fetch<LoginResponse>('http://localhost:3000/api/auth/login', {
		method: 'POST',
		body: {
			email: email.value,
			password: password.value,
		},
	});
	authStore.setToken(data.token);
	navigateTo('/account');
}
</script>
<template>
	<div>
		<h1>Мой аккаунт</h1>

		<form action="" class="login-form">
			<div class="login-form__inputs">
				<UITheInput v-model="email" variant="gray" placeholder="Email" />
				<UITheInput v-model="password" variant="gray" placeholder="Пароль" type="password" />
			</div>
			<div class="login-form__actions">
				<UITheButton @click.stop.prevent="login" color="ghost">Вход</UITheButton>
				<NuxtLink to="/auth/restore">Забыли пароль?</NuxtLink>
			</div>
		</form>
	</div>
</template>

<style scoped lang="scss">
h1 {
	text-align: center;
	font-weight: 500;
	font-size: 33px;
	line-height: 130%;
	text-align: center;
	margin-bottom: 64px;
}

.login-form {
	display: flex;
	flex-direction: column;
	gap: 40px;
	max-width: 500px;
	width: 100%;
	margin: 0 auto;

	//.login-form__inputs
	&__inputs {
		display: flex;
		flex-direction: column;
		gap: 40px;

		* {
			flex: 0 1 calc((100% - 40px) / 2);
		}
	}

	//.login-form__actions
	&__actions {
		display: flex;
		flex-direction: column;
		gap: 15px;

		a {
			font-weight: 400;
			font-size: 16px;
			line-height: 169%;
			color: #000;
			text-align: center;
			text-decoration: none;
		}
	}
}
</style>
