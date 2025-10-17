<template>
	<div>
		<div class="account">
			<div class="account__title">
				<h1>Мой аккаунт</h1>
			</div>
			<div class="account__body">
				<UITheButton @click.stop.prevent="logout" color="ghost">Выход</UITheButton>
			</div>
		</div>
	</div>
</template>

<script setup>
definePageMeta({
	middleware: 'auth',
});

const useAuth = useAuthStore();

const logout = () => {
  useAuth.clearToken()
  navigateTo('/auth/login')
}
</script>

<style lang="scss" scoped></style>
