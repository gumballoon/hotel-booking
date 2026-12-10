<template>
  <router-link :to="route" class="nav-entry" @click="emit('clicked')">
    <!-- Icon -->
    <component v-if="icon" :is="icon" class="icon" />
    <!-- Label -->
    <span v-if="label">{{ label }}</span>
    <!-- Notifications Chip -->
    <div v-if="notifications" class="notifications-chip">
      <span>{{ notifications }}</span>
    </div>
  </router-link>
</template>

<script setup>
/* Props List
@icon {Object} sets the entry icon (a Vue component, e.g. an imported svg?component)
@label {String} sets the entry label
@notifications {Number} sets the notifications chip count (hidden when 0 or omitted)
@route {String} sets the router-link destination (the router adds .is-selected when it's the active route)
*/

// Props
defineProps({
  icon: Object,
  label: String,
  notifications: {
    type: Number,
    default: 0,
  },
  route: String,
})

// Emits
const emit = defineEmits(['clicked'])
</script>

<style lang="scss" scoped>
.nav-entry {
  @include DMSans-500-Regular;
  color: $neutral-600;
  font-size: 0.9rem;
  text-decoration: none;

  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;

  border: 2px solid transparent;
  border-radius: 15px;

  user-select: none;
  cursor: pointer;
  transition: all ease-in-out 0.15s;

  .icon {
    flex-shrink: 0;
    :deep(g) {
      stroke: $neutral-600;
    }
    transition: all ease-in-out 0.15s;
  }

  .notifications-chip {
    @include Fraunces-400-Regular;
    color: $neutral-0;
    font-size: 0.65rem;

    width: 1rem;
    height: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: auto;

    background-color: $terracotta-600;
    border-radius: 50%;
  }

  &.is-selected {
    color: $neutral-900;
    background-color: $neutral-0;
    box-shadow:
      0 2px 2px $neutral-400,
      -2.5px 0 0 $terracotta-600;

    .icon {
      :deep(g) {
        stroke: $terracotta-600;
      }
    }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        box-shadow:
          0 2px 2px $neutral-400,
          -2.5px 0 0 $terracotta-600;
      }
    }
  }

  &:focus-visible {
    outline: none;
  }

  @media (hover: hover) and (pointer: fine) {
    &:hover {
      background-color: $neutral-50;
    }
  }

  &:active {
    color: $neutral-900;
  }
}
</style>
