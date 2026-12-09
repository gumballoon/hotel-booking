<template>
  <button
    v-html="visualLabel"
    :disabled="disabled"
    :aria-label="type === 'closing' ? 'Close' : undefined"
    :class="[type, { disabled: disabled, selected: selected }]"
    class="button-generic"
    @click="emit('clicked')"
  />
</template>

<script setup>
// Assets
import iconClose from '@/assets/images/icon-close.svg'

// Vue
import { computed } from 'vue'

/* Props List
@type {String} sets the button type - 'primary' | 'secondary' | 'closing' | 'tab'
@label {String} sets the button label (ignored when type is 'closing')
@disabled {Boolean} sets the button as disabled
@selected {Boolean} sets the selected state, which is only effective with the tag type
*/

// Props
const props = defineProps({
  type: String,
  label: String,
  disabled: Boolean,
  selected: Boolean,
})

// Emits
const emit = defineEmits(['clicked'])

// Computed
const visualLabel = computed(() => {
  if (props.type === 'primary' || props.type === 'secondary' || props.type === 'tab') {
    return props.label
  } else if (props.type === 'closing') {
    return `<img src="${iconClose}" alt="">`
  }
  return ''
})
</script>

<style lang="scss" scoped>
.button-generic {
  height: max-content;
  padding: 0.5rem 1rem;
  border-radius: 20px;

  cursor: pointer;
  user-select: none;

  @include DMSans-600-Regular;
  font-size: 0.85rem;

  &.primary,
  &.closing,
  &.tab {
    background-color: transparent;
    color: $neutral-900;
    border: 1px solid $neutral-400;
  }

  &.secondary {
    background-color: $neutral-900;
    color: $neutral-0;
    border: 1px solid $neutral-900;
  }

  &.closing {
    padding: 0.5rem;
  }

  &.tab {
    background-color: $neutral-0;
    color: $neutral-700;

    @include DMMono-400-Regular;
    text-transform: uppercase;
    font-size: 0.7rem;
    letter-spacing: 0.05rem;

    transition: all 0.25s ease-in-out;

    &.selected {
      background-color: $neutral-900;
      color: $neutral-0;
    }
  }

  &.disabled {
    opacity: 0.75;
    cursor: not-allowed;
  }
}
</style>
