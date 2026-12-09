<template>
  <div class="your-stay page-view">
    <!-- Page Header -->
    <page-header v-bind="data.pageHeader" />

    <!-- Cards -->
    <div class="cards">
      <!-- Card List -->
      <card-list v-bind="data.cardList" />

      <!-- Card Host -->
      <card-host v-bind="data.cardHost" />
    </div>

    <!-- Cards Legend -->
    <div class="cards-legend">
      <icon-sparkle class="icon" />
      <span>Hover to fan</span>
      <icon-sparkle class="icon" />
    </div>

    <!-- Card Group -->
    <card-group v-bind="data.cardGroup" />
  </div>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import PageHeader from '@/components/PageHeader.vue'
import CardList from '@/components/cards/CardList.vue'
import CardHost from '@/components/cards/CardHost.vue'
import CardGroup from '@/components/cards/CardGroup.vue'

// Assets
import iconSparkle from '@/assets/images/icon-sparkle.svg?component'

// Data
import { data } from '@/assets/data/views/yourStay'
</script>

<style lang="scss" scoped>
.your-stay {
  .cards {
    display: flex;
    flex-direction: column;
    gap: 2rem;

    .card-list,
    .card-host {
      transition: all ease-in-out 0.25s;
    }

    @media (min-width: 1024px) {
      flex-direction: row;
      gap: 0rem;

      .card-list {
        margin-left: 2rem;
        rotate: -5deg;
      }

      .card-host {
        margin-right: 2rem;
        rotate: 5deg;
      }

      &:hover {
        .card-list,
        .card-host {
          margin: 0 1rem;
          rotate: 0deg;
        }
      }
    }
  }

  .cards-legend {
    display: none;
    align-items: center;
    gap: 0.5rem;

    @include DMMono-400-Regular;
    text-transform: uppercase;
    font-size: 0.7rem;
    letter-spacing: 0.1rem;
    color: $neutral-600;

    @media (min-width: 1024px) {
      display: flex;
    }
  }
}
</style>
