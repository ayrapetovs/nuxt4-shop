<script setup lang="ts">
const { color = 'primary' } = defineProps<{
	color: 'primary' | 'ghost';
}>();


</script>

<template>
	<button class="btn" :class="color">
		<slot></slot>
	</button>
</template>

<style scoped>
.btn {
	font-weight: 700;
	font-size: 16px;
	text-align: center;
	border-radius: 4px;
	cursor: pointer;
	outline: none;
	padding: 16px;
	transition: 0.3s ease;
	font-family: var(--font);
	border: 1px solid var(--black);
}

.primary {
	color: var(--white);
	background-color: var(--black);
	font-family: var(--font);
}

.primary:hover {
	background: transparent;
	color: var(--black);
}

.ghost {
	color: var(--black);
	background-color: transparent;
}

.ghost:hover {
	background-color: var(--black);
	color: var(--white);
}
</style>
