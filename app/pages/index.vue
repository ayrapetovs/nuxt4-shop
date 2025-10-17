<script setup lang="ts">
const { data: productData } = await useFetch('http://localhost:3002/products?_start=0&_end=6&discount_gte=1')

console.log(productData.value);
</script>

<template>
	<div>
		<MainSlider />

    <section class="last-products section">

        <div class="last-products__inner">
          <div class="title-block">
            <h2>Последние поступления</h2>
          </div>
          <div class="catalog-list">
            <ProductCard v-for="product in productData" :key="product.id" v-bind="product"/>
          </div>

        </div>

    </section>

	</div>
</template>


<style lang="scss" scoped>
.catalog-list {
  display: flex;
  align-items: stretch;
  flex-wrap: wrap;
  gap: 70px 24px;
  width: 100%;
  flex: 1 1;

  .product-card {
    flex: 0 1 calc((100% - 48px) / 3);
  }
}
</style>