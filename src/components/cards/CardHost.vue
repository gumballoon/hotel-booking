<template>
  <section class="card-host">
    <!-- Header -->
    <header v-if="header && (header.label || header.content)">
      <div class="text-container">
        <!-- Header Label -->
        <span class="label">{{ header.label }}</span>
        <!-- Header Content -->
        <span class="content">{{ header.content }}</span>
      </div>
      <img :src="iconSun" alt="" class="icon" />
    </header>

    <!-- Description -->
    <p v-if="description" class="description">{{ description }}</p>

    <!-- Footer -->
    <footer v-if="footer && (footer.label || footer.content)">
      <div class="text-container">
        <!-- Footer Label -->
        <span class="label">{{ footer.label }}</span>
        <!-- Footer Content -->
        <span class="content">{{ footer.content }}</span>
      </div>
    </footer>
  </section>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Assets
import iconSun from '@/assets/images/icon-sun.svg'

/* Props List
@header {Object} sets the card header (rendered when label or content is provided)
	- label {String} sets the header label
	- content {String} sets the header content
@description {String} sets the card description
@footer {Object} sets the card footer (rendered when label or content is provided)
	- label {String} sets the footer label
	- content {String} sets the footer content
*/

// Props
defineProps({
  header: Object,
  description: String,
  footer: Object,
})
</script>

<style lang="scss" scoped>
.card-host {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  border-radius: 20px;

  background-image: linear-gradient(to right, $terracotta-500, $terracotta-600);
  box-shadow: 0px 5px 20px $neutral-400;
  color: $neutral-0;

  header,
  footer {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;

    .text-container {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;

      .label {
        @include DMMono-400-Regular;
        font-size: 0.65rem;
        letter-spacing: 0.1rem;
        text-transform: uppercase;

        color: $neutral-300;
      }

      .content {
        @include Fraunces-500-Regular;
        font-style: italic;
        font-size: 1.65rem;
      }
    }

    .icon {
      width: 1.5rem;
      height: 1.5rem;
    }
  }

  .description {
    @include DMSans-400-Regular;
  }

  footer {
    .text-container {
      gap: 0rem;

      .label {
        text-transform: capitalize;
      }

      .content {
        font-style: normal;
        font-size: 1rem;
      }
    }
  }
}
</style>
