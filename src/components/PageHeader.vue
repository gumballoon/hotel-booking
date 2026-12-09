<template>
  <div class="page-header">
    <!-- Text Container -->
    <div :class="`size-${textSize}`" class="text-container" v-if="label || content">
      <span v-if="label" class="label">{{ label }}</span>
      <span v-if="content" v-html="content" class="content" />
    </div>

    <!-- Buttons Container -->
    <div class="buttons-container">
      <!-- Button Primary -->
      <button-generic
        v-if="buttonPrimary"
        :label="buttonPrimary.label"
        type="primary"
        @clicked="handleButtonPrimaryClick(buttonPrimary.toastLabel)"
      />

      <!-- Button Secondary -->
      <button-generic
        v-if="buttonSecondary"
        :label="buttonSecondary.label"
        type="secondary"
        @clicked="handleButtonSecondaryClick(buttonSecondary.toastLabel)"
      />

      <!-- Closing Button -->
      <button-generic
        v-if="hasClosingButton"
        type="closing"
        @clicked="emit('buttonClosingClicked')"
      />
    </div>
  </div>

  <!-- Toast (Button Primary) -->
  <toast-generic
    v-if="showToastPrimary"
    :key="toastKeyPrimary"
    :label="toastLabelPrimary"
    @hideToast="showToastPrimary = false"
  />

  <!-- Toast (Button Secondary) -->
  <toast-generic
    v-if="showToastSecondary"
    :key="toastKeySecondary"
    :label="toastLabelSecondary"
    @hideToast="showToastSecondary = false"
  />
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import ButtonGeneric from '@/components/ButtonGeneric.vue'
import ToastGeneric from '@/components/ToastGeneric.vue'

// Vue
import { ref } from 'vue'

/* Props List
@label {String} sets the header label
@content {String} sets the header content (rendered as HTML)
@textSize {String} sets the text size class - defaults to 'medium'
@buttonPrimary {Object} renders the primary button when provided
	- label {String} sets the button label
	- toastLabel {String} sets the toast label shown on click (no toast if omitted)
@buttonSecondary {Object} renders the secondary button when provided
	- label {String} sets the button label
	- toastLabel {String} sets the toast label shown on click (no toast if omitted)
@hasClosingButton {Boolean} renders the closing button
*/

// Props
defineProps({
  label: String,
  content: String,
  textSize: {
    type: String,
    default: 'medium',
  },
  buttonPrimary: Object,
  buttonSecondary: Object,
  hasClosingButton: Boolean,
})

// Emits
const emit = defineEmits(['buttonPrimaryClicked', 'buttonSecondaryClicked', 'buttonClosingClicked'])

// Refs
const showToastPrimary = ref(false)
const showToastSecondary = ref(false)
const toastLabelPrimary = ref('')
const toastLabelSecondary = ref('')
// a new key forces a fresh toast mount on every click
const toastKeyPrimary = ref(0)
const toastKeySecondary = ref(0)

// handle button clicks
function hideAllToasts() {
  if (showToastPrimary.value === true) showToastPrimary.value = false
  if (showToastSecondary.value === true) showToastSecondary.value = false
}
function handleButtonPrimaryClick(label) {
  hideAllToasts()
  if (label) {
    toastKeyPrimary.value++
    showToastPrimary.value = true
    toastLabelPrimary.value = label
  }
  emit('buttonPrimaryClicked')
}
function handleButtonSecondaryClick(label) {
  hideAllToasts()
  if (label) {
    toastKeySecondary.value++
    showToastSecondary.value = true
    toastLabelSecondary.value = label
  }
  emit('buttonSecondaryClicked')
}
</script>

<style lang="scss" scoped>
.page-header {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;

  .text-container {
    display: flex;
    flex-direction: column;

    .label {
      @include DMMono-400-Regular;
      font-size: 0.8rem;
      letter-spacing: 0.05rem;
      text-transform: uppercase;
    }

    .content {
      @include Fraunces-500-Regular;
      color: $neutral-900;

      :deep(i) {
        color: $terracotta-500;
      }
    }

    &.size-medium {
      .label {
        color: $neutral-500;
      }

      .content {
        font-size: 1.85rem;

        @media (min-width: 1024px) {
          font-size: 2.1rem;
        }
      }
    }

    &.size-small {
      .label {
        color: $terracotta-500;
      }

      .content {
        font-size: 1.65rem;
      }
    }
  }

  .buttons-container {
    height: max-content;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: flex-end;
  }
}
</style>
