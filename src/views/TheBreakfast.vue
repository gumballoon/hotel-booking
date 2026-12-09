<template>
  <div class="the-breakfast page-view">
    <!-- Page Header -->
    <page-header v-bind="data.pageHeader" @buttonPrimaryClicked="showNoteModal = true" />

    <!-- Note Modal -->
    <note-modal
      v-if="showNoteModal"
      @hideModal="showNoteModal = false"
      @showToast="(label) => handleToast(label)"
    />

    <!-- Carousel -->
    <carousel-generic v-bind="data.carouselGeneric" />

    <!-- Cards -->
    <div class="cards">
      <!-- Card List -->
      <card-list v-bind="data.cardList" />

      <!-- Card Host -->
      <card-host v-bind="data.cardHost" />
    </div>

    <!-- Toast (Button Secondary) -->
    <toast-generic v-if="showToast" :label="toastLabel" @hideToast="showToast = false" />
  </div>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import PageHeader from '@/components/PageHeader.vue'
import NoteModal from '@/components/NoteModal.vue'
import CarouselGeneric from '@/components/CarouselGeneric.vue'
import CardList from '@/components/cards/CardList.vue'
import CardHost from '@/components/cards/CardHost.vue'
import ToastGeneric from '@/components/ToastGeneric.vue'

// Vue
import { ref } from 'vue'

// Data
import { data } from '@/assets/data/views/theBreakfast'

// Refs
const showNoteModal = ref(false)
const showToast = ref(false)
const toastLabel = ref('')

// Functions
function handleToast(label) {
  if (label) {
    toastLabel.value = label
    showToast.value = true
  }
}
</script>

<style lang="scss" scoped>
.the-breakfast {
  .cards {
    display: flex;
    flex-direction: column;
    gap: 1rem;

    @media (min-width: 1024px) {
      flex-direction: row;
      gap: 2rem;
    }
  }
}
</style>
