<template>
  <div class="timeline-horizontal">
    <!-- Image -->
    <div
      class="image"
      ref="imageRef"
      :style="{
        height: `${imageSize.height}px`,
        backgroundImage: `url(${JSON.stringify(image)})`,
        backgroundPosition: `${positionX}px 0px`,
      }"
      @pointerdown="startDrag"
      @pointermove="drag"
      @pointerup="stopDrag"
      @pointercancel="stopDrag"
      @lostpointercapture="stopDrag"
    />

    <!-- Image Legend -->
    <div class="image-legend">
      <icon-sparkle class="icon" />
      <span>{{ imageLegend }}</span>
      <icon-sparkle class="icon" />
    </div>

    <!-- Entries Container -->
    <div class="entries-container">
      <!-- Entries Label -->
      <span class="label">{{ entriesLabel }}</span>

      <!-- Entries -->
      <div class="entries">
        <div class="entry" v-for="(entry, index) in entries" :key="index">
          <!-- Marker -->
          <div :style="{ backgroundColor: entry.color }" class="marker" />

          <!-- Title -->
          <span class="title">{{ entry.title }}</span>

          <!-- Description -->
          <span class="description">{{ entry.description }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Vue
import { ref, watch, onMounted, onUnmounted } from 'vue'
// Assets
import iconSparkle from '@/assets/images/icon-sparkle.svg?component'

/* Props List
@image {String} sets the image URL
@imageLegend {String} sets the image legend
@entries {Array} sets the entries, each entry has the structure:
	- color {String} sets the entry color
	- title {String} sets the entry title
	- description {String} sets the entry description
@entriesLabel {String} sets the entries label
*/

// Props
const props = defineProps({
  image: String,
  imageLegend: String,
  entries: Array,
  entriesLabel: String,
})

// Refs
const imageSize = ref({ width: 0, height: 0 })
const positionX = ref(0)
const isDragging = ref(false)
const startX = ref(0)
const initialX = ref(0)
const imageRef = ref(null)

// re-clamps the current position when the container width changes
function clampPosition(x) {
  // to keep the position within the image dimensions
  const containerWidth = imageRef.value.clientWidth

  const minX = Math.min(containerWidth - imageSize.value.width, 0)
  return Math.max(minX, Math.min(x, 0))
}

function handleResize() {
  positionX.value = clampPosition(positionX.value)
}

// Lifecycle
onMounted(() => window.addEventListener('resize', handleResize))
onUnmounted(() => window.removeEventListener('resize', handleResize))

function startDrag(event) {
  isDragging.value = true

  event.currentTarget.setPointerCapture(event.pointerId)

  startX.value = event.clientX
  initialX.value = positionX.value
}

function drag(event) {
  if (!isDragging.value) return

  const x = initialX.value + event.clientX - startX.value
  positionX.value = clampPosition(x)
}

function stopDrag() {
  isDragging.value = false
}

// to get the image size
watch(
  () => props.image,
  (path) => {
    const img = new Image()

    img.onload = () => {
      imageSize.value = {
        width: img.naturalWidth,
        height: img.naturalHeight,
      }
    }

    img.src = path
  },
  { immediate: true },
)
</script>

<style lang="scss" scoped>
.timeline-horizontal {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1rem;

  .image {
    width: 100%;
    border-radius: 20px;

    background-repeat: no-repeat;
    background-size: auto;

    cursor: grab;
    touch-action: pan-y;
    user-select: none;
  }

  .image-legend {
    display: flex;
    align-items: center;
    gap: 0.5rem;

    @include DMMono-400-Regular;
    text-transform: uppercase;
    font-size: 0.7rem;
    letter-spacing: 0.1rem;
    color: $neutral-600;
  }

  .entries-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 2rem;

    background-color: $neutral-0;
    border-radius: 20px;

    .label {
      @include DMMono-400-Regular;
      font-size: 0.7rem;
      letter-spacing: 0.1rem;
      color: $neutral-500;
      text-transform: uppercase;
    }

    .entries {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;

      @media (min-width: 1024px) {
        display: flex;
        justify-content: space-between;
        gap: 0;
      }

      .entry {
        position: relative;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.4rem;

        .marker {
          width: 1rem;
          height: 1rem;
          border: 0.15rem solid $neutral-0;
          border-radius: 50%;
          outline: 0.05rem solid $neutral-200;
        }

        .title {
          @include Fraunces-500-Regular;
          font-size: 1rem;
          color: $neutral-900;
        }

        .description {
          @include DMMono-400-Regular;
          font-size: 0.8rem;
          color: $neutral-500;
        }

        @media (min-width: 1024px) {
          // connector line between markers
          .marker::after {
            content: '';
            position: absolute;
            top: 0.4rem;
            left: 1rem;
            width: 100%;
            height: 0.1rem;
            background-color: $neutral-400;
          }
        }
      }
    }
  }
}
</style>
