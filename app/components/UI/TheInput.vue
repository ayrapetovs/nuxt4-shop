<script setup lang="ts">
const { variant } = defineProps<{
	variant: 'gray' | 'black';
}>();
const data = defineModel<string>();
</script>

<template>
	<input v-model="data" :class="[variant]" class="input" />
</template>

<style scoped>
.input {
	padding: 12px 0;
	background: none;
	border: none;
	outline: none;
	width: 100%;
	color: var(--black);
}
.input::placeholder {
	color: var(--dark-gray);
	font-family: var(--font);
}
.gray {
	border-bottom: 1px solid var(--gray);
}

.black {
	border-bottom: 1px solid var(--black);
}
</style>
