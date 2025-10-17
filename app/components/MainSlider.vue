<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import {Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'


const slides = [
  { img: '../images/main-slide-1.png' },
  { img: '../images/main-slide-2.png' }
]
</script>

<template>
  <Swiper
      :slides-per-view="1"
      :modules="[Pagination]"
      :space-between="20"
      class="main-slider"
      navigation
      pagination
  >

    <SwiperSlide v-for="(slide, idx) in slides" :key="idx">
      <div class="main-slide">
        <NuxtImg :src="slide.img"/>
      </div>
    </SwiperSlide>

  </Swiper>
</template>


<style lang="scss" scoped>
  .main-slide {
    border-radius: 20px;
    overflow: hidden;

    picture {
      display: flex;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      aspect-ratio: 1248/646;
    }
  }


  .main-slider {
    border-radius: 20px;
    overflow: hidden;
    .swiper-pagination {
      display: flex;
      align-items: center;
      gap: 12px;
      justify-content: center;
    }

    .swiper-pagination-bullet {
      background-color: #fff;
      width: 9px;
      height: 9px;
      border: 1px solid #fff;
      border-radius: 50%;
      margin: 0;
      opacity: 0;
    }
  }

</style>
