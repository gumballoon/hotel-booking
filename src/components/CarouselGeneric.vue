<template>
  <div
    :style="{ backgroundImage: `url(${JSON.stringify(selectedItem.image)})` }"
    class="carousel-generic"
    tabindex="0"
    role="region"
    aria-roledescription="carousel"
    :aria-label="label"
    @keydown.left.prevent="showPrevious"
    @keydown.right.prevent="showNext"
  >
    <!-- Navigation Arrows -->
    <div class="arrows">
      <!-- Arrow Left -->
      <button class="arrow left" aria-label="Previous image" @click="showPrevious">
        <icon-arrow-left />
      </button>
      <!-- Arrow Right -->
      <button class="arrow right" aria-label="Next image" @click="showNext">
        <icon-arrow-right />
      </button>
    </div>

    <!-- Content -->
    <div class="content">
      <!-- Label -->
      <span class="label">{{ label }} · {{ String(selectedIndex + 1).padStart(2, '0') }}</span>

      <!-- Title -->
      <span class="title">{{ selectedItem.title }}</span>
    </div>

    <!-- Navigation Dots -->
    <div class="dots">
      <button
        class="dot"
        v-for="(item, index) in items"
        :key="index"
        :class="{ selected: index === selectedIndex }"
        :aria-label="item.title"
        :aria-current="index === selectedIndex"
        @click="selectedIndex = index"
      />
    </div>
  </div>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Vue
import { ref, computed } from 'vue'
// Assets
import iconArrowLeft from '@/assets/images/icon-arrow-left.svg?component'
import iconArrowRight from '@/assets/images/icon-arrow-right.svg?component'

/* Props List
@label {String} sets the general label for all items
@items {Array} sets the items to be display, each item has the structure:
	- title {String} sets the item's title
	- image {String} sets the item's image URL
*/

// Props
const props = defineProps({
  label: String,
  items: Array,
})

// Refs
const selectedIndex = ref(0)

// Computed
const selectedItem = computed(() => props.items[selectedIndex.value])

function showPrevious() {
  selectedIndex.value = (selectedIndex.value - 1 + props.items.length) % props.items.length
}

function showNext() {
  selectedIndex.value = (selectedIndex.value + 1) % props.items.length
}
</script>

<style lang="scss" scoped>
.carousel-generic {
  position: relative;
  width: 100%;
  height: 16rem;
  display: flex;
  align-items: flex-end;

  background-position: center;
  background-size: cover;
  border-radius: 20px;
  overflow: hidden;

  .arrows {
    position: absolute;
    width: 100%;
    height: 100%;
    padding: 1rem;

    display: flex;
    justify-content: space-between;
    align-items: center;

    .arrow {
      width: 3rem;
      height: 3rem;
      display: flex;
      justify-content: center;
      align-items: center;

      padding: 0;
      border: none;
      background-color: $neutral-0;
      border-radius: 50%;
      box-shadow: 0 2px 2px $neutral-400;

      user-select: none;
      transition: all ease-in-out 0.25s;
      cursor: pointer;

      svg {
        width: 1.25rem;
        height: 1.25rem;

        :deep(path) {
          fill: $neutral-500;
          transition: all ease-in 0.15s;
        }
      }

      &.left:active {
        transform: translateX(-0.5rem);
      }

      &.right:active {
        transform: translateX(0.5rem);
      }

      &:focus-visible {
        outline: none;
      }

      @media (hover: hover) {
        &:hover {
          svg {
            :deep(path) {
              fill: $neutral-700;
            }
          }
        }
      }
    }
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    padding: 0.8rem 2rem;

    .label {
      @include DMMono-400-Regular;
      text-transform: uppercase;
      font-size: 0.7rem;
      letter-spacing: 0.1rem;
      color: $neutral-100;
    }

    .title {
      @include Fraunces-500-Regular;
      font-size: 1.5rem;
      font-style: italic;
      color: $neutral-0;
    }

    @media (min-width: 1024px) {
      padding: 1.5rem 2rem;
    }
  }

  .dots {
    position: absolute;
    bottom: 1.5rem;
    right: 2rem;

    display: none;
    gap: 0.25rem;

    .dot {
      width: 1rem;
      height: 1rem;

      padding: 0;
      border: none;
      border-radius: 50%;
      background-color: $neutral-0;
      opacity: 0.5;

      cursor: pointer;
      transition: opacity ease-in-out 0.2s;

      &.selected,
      &:active {
        opacity: 0.75;
      }
    }

    @media (min-width: 1024px) {
      display: flex;
    }
  }

  &:focus {
    outline: none;
  }

  @media (min-width: 1024px) {
    height: 24rem;
  }
}
</style>
