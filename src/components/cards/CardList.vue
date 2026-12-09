<template>
  <section class="card-list">
    <!-- Header -->
    <header v-if="header && (header.label || header.content)">
      <div class="text-container">
        <!-- Header Label -->
        <span class="label">{{ header.label }}</span>
        <!-- Header Content -->
        <span class="content">{{ header.content }}</span>
      </div>
    </header>

    <!-- Items (Standard) -->
    <div v-if="type === 'standard'" class="items-standard">
      <!-- Standard Item -->
      <div v-for="(item, i) in items" :key="i" class="item">
        <!-- Standard Item Label -->
        <span class="label">{{ item.label }}</span>
        <!-- Standard Item Value -->
        <span class="value">{{ item.value }}</span>
      </div>
    </div>

    <!-- Items (Bullet) -->
    <div v-if="type === 'bullet'" class="items-bullet">
      <!-- Bullet Item -->
      <div v-for="(item, i) in items" :key="i" class="item">
        <!-- Checkmark -->
        <icon-checkmark class="icon" />

        <div class="text-container">
          <!-- Bullet Item Label -->
          <span class="label">{{ item.label }}</span>
          <!-- Bullet Item Value -->
          <span class="value">{{ item.value }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Assets
import iconCheckmark from '@/assets/images/icon-checkmark.svg?component'

/* Props List
@header {Object} sets the card header (rendered when label or content is provided)
	- label {String} sets the header label
	- content {String} sets the header content
@type {String} sets the items layout - 'standard' | 'bullet'
@items {Array} sets the list items
	- label {String} sets the item label
	- value {String} sets the item value
*/

// Props
defineProps({
  header: Object,
  type: String,
  items: Array,
})
</script>

<style lang="scss" scoped>
.card-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  border-radius: 20px;

  background-color: $neutral-0;
  box-shadow: 0px 5px 10px $neutral-400;

  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    .text-container {
      display: flex;
      flex-direction: column;
      gap: 0.1rem;

      .label {
        @include DMMono-400-Regular;
        font-size: 0.65rem;
        letter-spacing: 0.1rem;
        text-transform: uppercase;

        color: $terracotta-500;
      }

      .content {
        @include Fraunces-500-Regular;
        font-size: 1.25rem;
      }
    }
  }

  .items-standard {
    display: flex;
    flex-direction: column;

    .item {
      width: 100%;
      display: flex;
      justify-content: space-between;
      padding: 0.4rem 0;
      border-bottom: 1px solid $neutral-400;

      font-size: 0.9rem;

      .label {
        @include DMSans-400-Regular;
        color: $neutral-700;
      }

      .value {
        @include DMMono-400-Regular;
        color: $neutral-800;
      }
    }

    .item:last-of-type {
      border-bottom: none;
    }
  }

  .items-bullet {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;

    .item {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;

      .icon {
        width: 1rem;
        height: 1rem;
        margin-top: 0.2rem;
        color: $terracotta-500;
      }

      .text-container {
        display: flex;
        flex-direction: column;
        gap: 0.1rem;
        font-size: 1rem;

        .label {
          @include DMMono-500-Regular;
          color: $neutral-800;
          font-weight: 600;
        }

        .value {
          @include DMSans-400-Regular;
          color: $neutral-700;
        }
      }
    }

    // two columns on tablet, and on desktop only once the side-by-side cards are wide enough
    @media (min-width: 768px) and (max-width: 1023.98px), (min-width: 1280px) {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
    }
  }
}
</style>
