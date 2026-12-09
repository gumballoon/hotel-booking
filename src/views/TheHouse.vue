<template>
  <div class="the-house page-view">
    <!-- Page Header -->
    <page-header v-bind="data.pageHeader" />

    <!-- Carousel -->
    <carousel-generic v-bind="data.carouselGeneric" />

    <!-- Cards -->
    <div class="cards">
      <!-- Card List -->
      <card-list v-bind="data.cardList" />

      <!-- Card Host -->
      <card-host v-bind="data.cardHost" />
    </div>

    <!-- Card Tab -->
    <card-tab v-bind="data.cardTab" />
  </div>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import PageHeader from '@/components/PageHeader.vue'
import CarouselGeneric from '@/components/CarouselGeneric.vue'
import CardList from '@/components/cards/CardList.vue'
import CardHost from '@/components/cards/CardHost.vue'
import CardTab from '@/components/cards/CardTab.vue'

// Data
import { data } from '@/assets/data/views/theHouse'
</script>

<style lang="scss" scoped>
.the-house {
  .cards {
    display: flex;
    flex-direction: column;
    gap: 2rem;

    @media (min-width: 1024px) {
      flex-direction: row;
    }
  }
}
</style>
