
<script setup lang="ts">

const props = defineProps<{
  productId: number;
}>();

const cart = useCartStore();

const cartItem = computed(() =>
  cart.items.find((item) => item.id === props.productId)
);

const quantity = computed(() => cartItem.value?.quantity ?? 0);

function increase() {
  cart.increaseQuantity(props.productId);
}
function decrease() {
  cart.decreaseQuantity(props.productId);
}
</script>

<template>
  <div class="quantity">
    <Icon
      name="icons:minus"
      size="20px"
      class="cursor-pointer"
      @click="decrease"
    />
    <small>{{ quantity }}</small>
    <Icon
      name="icons:plus"
      size="20px"
      class="cursor-pointer"
      @click="increase"
    />
  </div>
</template>

<style scoped lang="scss">
.quantity {
	display: flex;
	align-items: center;
	gap: 20px;
	height: 53px;
	background: #efefef;
	border-radius: 4px;
	padding: 14px;

	span {
		cursor: pointer;
	}
}
</style>
