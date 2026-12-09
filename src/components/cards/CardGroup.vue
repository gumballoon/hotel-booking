<template>
  <div class="card-group">
    <!-- Card Group Item -->
    <section v-for="(card, index) in cards" :key="index" class="card-group-item">
      <!-- Header (only visible on Mobile/Tablet)-->
      <div v-if="card.icon" class="header">
        <!-- Icon -->
        <img :src="card.icon" alt="" class="icon" />

        <!-- Index Label -->
        <span class="label" :style="{ color: `${card.labelColor}` }">
          {{ String(index + 1).padStart(2, '0') }}
        </span>
      </div>

      <!-- Image (Left - only visible on Desktop) -->
      <div
        v-if="card.image && index % 2 === 0"
        :style="{ backgroundImage: `url(${JSON.stringify(card.image)})` }"
        class="image"
      >
        <span class="number">{{ String(index + 1).padStart(2, '0') }}</span>
      </div>

      <!-- Text Content-->
      <div
        v-if="card.labelPrimary || card.labelSecondary || card.title || card.description"
        class="text-content"
      >
        <!-- Label Primary (Mobile/Tablet) /  Label (Desktop) -->
        <div
          v-if="card.labelPrimary && card.labelSecondary"
          :style="{ color: `${card.labelColor}` }"
          class="label-primary"
        >
          <!-- Mobile/Tablet -->
          <span class="mobile-tablet">
            {{ card.labelPrimary }}
          </span>

          <!-- Desktop -->
          <span class="desktop">
            {{ `${card.labelPrimary} · ${card.labelSecondary}` }}
          </span>
        </div>

        <!-- Title -->
        <span v-if="card.title" class="title">
          {{ card.title }}
        </span>

        <!-- Label Secondary (Mobile/Tablet) -->
        <span v-if="card.labelSecondary" class="label-secondary">
          {{ card.labelSecondary }}
        </span>

        <!-- Description -->
        <p v-if="card.description" v-html="card.description" class="description" />
      </div>

      <!-- Image (Right - only visible on Desktop) -->
      <div
        v-if="card.image && index % 2 === 1"
        :style="{ backgroundImage: `url(${JSON.stringify(card.image)})` }"
        class="image"
      >
        <span class="number">{{ String(index + 1).padStart(2, '0') }}</span>
      </div>
    </section>
  </div>
</template>

<script setup>
/* Props List
@cards {Array} sets the group cards, each card has the structure:
	- @labelPrimary {String} sets the card label (desktop: shown as "labelPrimary · labelSecondary")
	- @labelSecondary {String} sets the card sub-label (shown under the title on mobile/tablet)
	- @labelColor {String} sets the label color
	- @title {String} sets the card title
	- @description {String} sets the card description (rendered as HTML)
	- @image {String} sets the card image (desktop only - alternates left/right by index)
	- @icon {String} sets the card icon (mobile/tablet only)
*/

// Props
defineProps({
  cards: Array,
})
</script>

<style lang="scss" scoped>
.card-group {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .card-group-item {
    width: 100%;
    display: flex;
    flex-direction: column;
    padding: 1.25rem;
    gap: 1rem;
    border-radius: 20px;

    background-color: $neutral-0;
    box-shadow: 0px 5px 10px $neutral-400;

    .header {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .icon {
        width: 2.5rem;
        height: 2.5rem;
      }

      .label {
        @include Fraunces-500-Regular;
        font-size: 1.25rem;
      }

      @media (min-width: 1024px) {
        display: none;
      }
    }

    .text-content {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      color: $neutral-900;

      .label-primary {
        .mobile-tablet {
          @include DMMono-400-Regular;
          font-size: 0.75rem;
          letter-spacing: 0.1rem;
          text-transform: uppercase;

          @media (min-width: 1024px) {
            display: none;
          }
        }

        .desktop {
          display: none;
          @include DMSans-500-Regular;
          font-size: 1rem;

          @media (min-width: 1024px) {
            display: inline-block;
          }
        }
      }

      .title {
        @include Fraunces-500-Regular;
        font-size: 1.25rem;
      }

      .label-secondary {
        margin-top: -0.25rem;

        @include DMSans-400-Regular;
        font-size: 0.8rem;
        color: $neutral-500;
        text-transform: capitalize;

        @media (min-width: 1024px) {
          display: none;
        }
      }

      .description {
        @include DMSans-400-Regular;
        font-size: 0.9rem;
        color: $neutral-700;
      }

      @media (min-width: 1024px) {
        gap: 0.5rem;
      }
    }

    .image {
      display: none;
      width: 25rem;
      height: 10rem;
      border-radius: 20px;

      background-size: cover;
      background-position: center;

      .number {
        @include Fraunces-500-Regular;
        font-size: 0.9rem;
        color: $neutral-0;
      }

      @media (min-width: 1024px) {
        display: block;
      }
    }

    @media (min-width: 1024px) {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }
  }
}
</style>
