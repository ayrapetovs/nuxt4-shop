<template>
	<div>restore</div>
</template>

<script setup>
const config = useRuntimeConfig();
const API_URL = config.public.apiurl;
const products = await $fetch(`${API_URL}/products`);

const pages = products.map((p) => ({
	loc: `/catalog/${p.id}`,
	changefreq: 'daily',
	priority: 0.7,
}));


</script>

<style lang="scss" scoped></style>
