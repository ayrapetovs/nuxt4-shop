<script setup lang="ts">
const { variant, input } = defineProps<{
	variant: 'gray' | 'black';
	input?: 'textarea' | 'input';
}>();
const data = defineModel<string>();
</script>

<template>
	<textarea
		v-if="input == 'textarea'"
		v-model="data"
		:class="[$style[variant], $style.input]"
	></textarea>
	<input v-else v-model="data" :class="[$style[variant], $style.input]" />
</template>

<style module>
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
