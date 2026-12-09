<template>
  <div class="around-town page-view">
    <!-- Page Header -->
    <page-header v-bind="data.pageHeader" />

    <!-- Timeline Horizontal -->
    <timeline-horizontal v-bind="data.timelineHorizontal" />

    <!-- Card Group -->
    <card-group v-bind="data.cardGroup" />

    <!-- Card Host -->
    <card-host v-bind="data.cardHost" />
  </div>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import PageHeader from '@/components/PageHeader.vue'
import CardHost from '@/components/cards/CardHost.vue'
import CardGroup from '@/components/cards/CardGroup.vue'
import TimelineHorizontal from '@/components/TimelineHorizontal.vue'

// Data
import { data } from '@/assets/data/views/aroundTown'
</script>
