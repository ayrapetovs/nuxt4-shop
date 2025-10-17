export default defineNuxtRouteMiddleware((from, to) => {
	const auth = useCookie<{token: string}>('auth');

	if(!auth.value?.token) {
		return navigateTo('auth/login')
	}
})