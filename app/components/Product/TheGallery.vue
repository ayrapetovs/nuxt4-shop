<script setup lang="ts">

import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/thumbs'
import { Thumbs } from 'swiper/modules'

const {gallery} = defineProps({
  gallery: []
})

const thumbsSwiper = ref(null)
</script>

<template>
  <!-- Миниатюры -->
  <Swiper
      class="thumbs-gallery"
      :slides-per-view="4"
      :space-between="40"
      watch-slides-progress
      direction="vertical"
      @swiper="thumbsSwiper = $event"
  >
    <SwiperSlide v-for="(slide, idx) in gallery" :key="'thumb-' + idx">
      <NuxtImg :src="slide" />
    </SwiperSlide>
  </Swiper>
  <!-- Основная галерея --> <!-- Основная галерея -->
  <Swiper
      class="main-gallery"
      :loop="true"
      :space-between="10"
      :thumbs="{ swiper: thumbsSwiper }"
      :modules="[Thumbs]"
  >
    <SwiperSlide v-for="(slide, idx) in gallery" :key="idx">
      <NuxtImg :src="slide" />
    </SwiperSlide>
  </Swiper>
</template>

<style scoped lang="scss">
.thumbs-gallery {
  height: 600px;
  flex: 0 0 120px;
  border-radius: 8px;
  overflow: hidden;

  img {
    aspect-ratio: 120/120;
    width: 100%;
    height: 100%;
  }
}

.main-gallery {
  border-radius: 8px;
  overflow: hidden;
  img {
    height: 100%;
    width: 100%;
    object-fit: cover;
    aspect-ratio: 540/600;
  }
}
</style>