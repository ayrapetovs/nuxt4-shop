<script setup lang="ts">
const { variant } = defineProps<{
	variant: 'gray' | 'black';
}>();
const data = defineModel<string>();
</script>

<template>
	<textarea v-model="data" :class="variant" class="textarea"/>
</template>

<style scoped>
.textarea {
	padding: 12px 0;
	background: none;
	border: none;
	outline: none;
	width: 100%;
	resize: none;
	min-height: 150px;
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
