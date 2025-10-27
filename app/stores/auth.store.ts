export const useAuthStore = defineStore(
	'auth',
	() => {
		const token = ref<string | null>();
		const user = ref<string | null>();

		function setToken(value: string) {
			token.value = value;
		}

		function setUser(value: any) {
			user.value = value;
		}

		function logout() {
			token.value = null;
			user.value = null;
		}

		return { token, user, setToken, setUser, logout };
	},
	{
		persist: true
	},
);
