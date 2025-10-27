<script setup lang="ts">
const config = useRuntimeConfig();
const API_URL = config.public.apiurl;

const email = ref<string>('');
const password = ref<string>('');
const name = ref<string>('');
const authStore = useAuthStore();



async function register() {
  try {
    const data = await $fetch<RegisterResponse>(`${API_URL}/register`, {
      method: 'POST',
      body: {
        email: email.value,
        password: password.value,
        name: name.value,
      },
    });

    authStore.setToken(data.accessToken);
    authStore.setUser(data.user);

    navigateTo('/account');
  } catch (error: any) {
    console.error('Ошибка регистрации:', error);
    alert('Ошибка при регистрации. Возможно, такой email уже существует.');
  }
}
</script>

<template>
  <div>
    <h1>Регистрация</h1>

    <form class="login-form" @submit.prevent="register">
      <div class="login-form__inputs">
        <UITheInput v-model="name" variant="gray" placeholder="Имя" />
        <UITheInput v-model="email" variant="gray" placeholder="Email" />
        <UITheInput
          v-model="password"
          variant="gray"
          placeholder="Пароль"
          type="password"
        />
      </div>

      <div class="login-form__actions">
        <UITheButton type="submit" color="ghost">Зарегистрироваться</UITheButton>
        <NuxtLink to="/auth/login">Уже есть аккаунт?</NuxtLink>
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

  &__inputs {
    display: flex;
    flex-direction: column;
    gap: 40px;

    * {
      flex: 0 1 calc((100% - 40px) / 2);
    }
  }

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
