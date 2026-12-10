<template>
  <teleport to="#note-modal-overlay-teleport">
    <div class="note-modal-wrapper">
      <div
        v-click-outside="() => emit('hideModal')"
        role="dialog"
        aria-modal="true"
        :aria-label="data.noteModal.pageHeader.label"
        class="note-modal"
      >
        <!-- Page Header -->
        <page-header
          v-bind="data.noteModal.pageHeader"
          text-size="small"
          @buttonClosingClicked="emit('hideModal')"
        />

        <!-- Description -->
        <p class="description">{{ data.noteModal.description }}</p>

        <!-- Text Area -->
        <textarea
          ref="textareaRef"
          v-model.trim="textareaValue"
          :placeholder="data.noteModal.placeholder"
          :aria-label="data.noteModal.textareaLabel"
          name="note"
          id="note"
          rows="5"
        />

        <!-- Buttons -->
        <div class="buttons-wrapper">
          <!-- Cancel -->
          <button-generic
            :label="data.noteModal.buttons.buttonPrimary.label"
            type="primary"
            @clicked="emit('hideModal')"
          />

          <!-- Send Note -->
          <button-generic
            :label="data.noteModal.buttons.buttonSecondary.label"
            :disabled="!Boolean(textareaValue)"
            type="secondary"
            @clicked="handleButtonSecondaryClick"
          />
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import PageHeader from '@/components/PageHeader.vue'
import ButtonGeneric from '@/components/ButtonGeneric.vue'
// Data
import { data } from '@/assets/data/views/theBreakfast'
// Vue
import { ref, onMounted, onUnmounted } from 'vue'

// Emits
const emit = defineEmits(['hideModal', 'showToast'])

// Refs
const textareaValue = ref('')
const textareaRef = ref(null)

function handleButtonSecondaryClick() {
  if (textareaValue.value) {
    emit('showToast', data.noteModal.buttons.buttonSecondary.toastLabel)
    emit('hideModal')
  }
}

// close the modal with Escape (listener removed when the modal unmounts)
function handleKeydown(event) {
  if (event.key === 'Escape') emit('hideModal')
}

// Lifecycle
onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  // move the focus into the modal so keyboard users can start typing right away
  textareaRef.value.focus()
})
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<style lang="scss" scoped>
.note-modal-wrapper {
  position: fixed;
  inset: 0;
  backdrop-filter: brightness(80%);

  display: flex;
  justify-content: center;
  align-items: center;

  .note-modal {
    width: 80%;
    max-width: 475px;

    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 2rem;
    border-radius: 20px;

    background-color: $neutral-100;

    .description {
      @include DMSans-400-Regular;
      font-size: 0.95rem;
      color: $neutral-700;
    }

    textarea {
      margin: 0.75rem 0;
      padding: 0.5rem 0.75rem;
      border-color: transparent;
      border-radius: 10px;
      resize: none;

      @include DMSans-400-Regular;

      &::placeholder {
        color: $neutral-500;
      }

      &:focus {
        outline: none;
        border-color: $neutral-500;
      }
    }

    .buttons-wrapper {
      display: flex;
      justify-content: flex-end;
      gap: 0.25rem;
    }
  }
}
</style>
