<script setup lang="ts">
const { id, isShow } = defineProps({
	id: Number,
	isShow: Boolean,
});

const favoriteStore = useFavoritesStore();
</script>

<template>
	<button
		v-show="isShow || favoriteStore.isFavorite(id)"
		class="favorite"
		@click.stop.prevent="() => favoriteStore.toggleFavorite(id)"
	>

		<Icon v-if="favoriteStore.isFavorite(id)" name="icons:favorite-add" size="18px" />
		<Icon v-else name="icons:favorite-none" size="18px" />
	</button>
</template>

<style scoped lang="scss">
.favorite {
	position: absolute;
	right: 16px;
	top: 16px;
	cursor: pointer;
	border: none;
	outline: none;
	background: transparent;
	transition: 0.3s ease;
	will-change: transform;
	&:hover {
		transform: scale(1.2);
	}
}
.detail-favorite {
	position: static;
}
</style>
