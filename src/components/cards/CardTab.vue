<template>
  <div class="card-tab">
    <!-- Header -->
    <div class="header">
      <!-- Header Title -->
      <span class="title">{{ header.title }}</span>
      <!-- Header Helper -->
      <div class="helper">
        <icon-sparkle class="icon" />
        <span>{{ header.helper }}</span>
        <icon-sparkle class="icon" />
      </div>
    </div>

    <!-- Buttons -->
    <div class="buttons">
      <button-generic
        v-for="(card, index) in cards"
        type="tab"
        :key="index"
        :label="card.label"
        :selected="index === selectedIndex"
        @clicked="() => (selectedIndex = index)"
      />
    </div>

    <!-- Selected Card -->
    <div v-if="selectedCard" class="selected-card">
      <!-- Image -->
      <div
        :style="{ backgroundImage: `url(${JSON.stringify(selectedCard.image)})` }"
        class="image"
      />

      <!-- Text Content -->
      <div
        v-if="selectedCard.label || selectedCard.title || selectedCard.description"
        class="text-content"
      >
        <!-- Label -->
        <span v-if="selectedCard.label" :style="{ color: selectedCard.labelColor }" class="label">
          {{ selectedCard.label }}
        </span>

        <!-- Title -->
        <span v-if="selectedCard.title" class="title">
          {{ selectedCard.title }}
        </span>

        <!-- Description -->
        <p v-if="selectedCard.description" class="description">
          {{ selectedCard.description }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import ButtonGeneric from '@/components/ButtonGeneric.vue'

// Vue
import { ref, computed } from 'vue'

// Assets
import iconSparkle from '@/assets/images/icon-sparkle.svg?component'

/* Props List
@header {Object} sets the card header (required)
	- title {String} sets the header title (left side)
	- helper {String} sets the header helper (right side)
@cards {Array} sets the tab cards, each card has the structure:
	- @label {String} sets the card label and tag label
	- @labelColor {String} sets the card label color
	- @title {String} sets the card title
	- @description {String} sets the card description
	- @image {String} sets the card image
*/

// Props
const props = defineProps({
  header: Object,
  cards: Array,
})

// Refs
const selectedIndex = ref(0)

// Computed
const selectedCard = computed(() => props.cards[selectedIndex.value])
</script>

<style lang="scss" scoped>
.card-tab {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;

    @include DMMono-400-Regular;
    letter-spacing: 0.1rem;
    text-transform: uppercase;
    color: $neutral-500;

    .title {
      font-size: 0.65rem;
    }

    .helper {
      display: flex;
      align-items: center;
      gap: 0.7rem;

      .icon {
        width: 0.5rem;
        height: 0.5rem;

        :deep(path) {
          fill: $neutral-500;
        }
      }

      span {
        font-size: 0.6rem;
      }
    }
  }

  .buttons {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .selected-card {
    width: 100%;
    background-color: $neutral-0;
    border-radius: 20px;
    overflow: hidden;

    .image {
      width: 100%;
      height: 12rem;
      background-position: center;
      background-size: cover;

      @media (min-width: 1024px) {
        width: 50%;
        height: 24rem;
      }
    }

    .text-content {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
      padding: 2rem;

      .label {
        @include DMSans-400-Regular;
        font-size: 1rem;
      }

      .title {
        @include Fraunces-500-Regular;
        font-size: 1.5rem;
        color: $neutral-900;
      }

      .description {
        @include DMSans-400-Regular;
        font-size: 0.9rem;
        color: $neutral-700;
      }

      @media (min-width: 1024px) {
        width: 50%;
      }
    }

    @media (min-width: 1024px) {
      display: flex;
      align-items: center;
    }
  }
}
</style>
