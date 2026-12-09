<template>
  <teleport :to="to">
    <!-- Bottom sliding animation -->
    <transition name="animate-toast" appear @after-leave="emit('hideToast')">
      <div v-if="showToast" class="toast-generic">
        <!-- Checkmark -->
        <icon-checkmark class="checkmark" />
        <!-- Label -->
        <span class="label">{{ label }}</span>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components

// Assets
import IconCheckmark from '@/assets/images/icon-checkmark.svg?component'

// Vue
import { ref, onMounted } from 'vue'

/* Props List
@label {String} sets the toast label
@to {String} sets the teleport target selector
*/

// Props
defineProps({
  label: String,
  to: {
    type: String,
    default: '#toast-overlay-teleport',
  },
})

// Emits
const emit = defineEmits(['hideToast'])

// Ref
const showToast = ref(true)

onMounted(() => {
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2500)
})
</script>

<style lang="scss" scoped>
.toast-generic {
  transition: all 400ms ease-in-out;
  &.animate-toast-enter-active,
  &.animate-toast-leave-active {
    transform: translateY(0);
    opacity: 1;
  }

  &.animate-toast-enter-from,
  &.animate-toast-leave-to {
    transform: translateY(100%);
    opacity: 0;
  }

  width: max-content;
  height: max-content;

  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  gap: 10px;

  position: fixed;
  bottom: 1rem;
  right: 1rem;

  background-color: $neutral-900;
  border-radius: 10px;

  .checkmark {
    width: 16px;
    height: 16px;
    color: $sun-600;
  }

  .label {
    @include DMSans-400-Regular;
    color: $neutral-0;
    font-size: 0.9rem;
  }
}
</style>
