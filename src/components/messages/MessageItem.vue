<template>
  <div :class="{ 'is-sender': isSender }" class="message-item">
    <!-- Author Initial -->
    <div class="author-initial">
      <i>{{ authorName[0].toUpperCase() }}</i>
    </div>

    <!-- Wrapper -->
    <div class="content-wrapper">
      <p class="content">{{ content }}</p>
      <span class="date">{{ formattedDate }}</span>
    </div>
  </div>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components

// Vue
import { computed } from 'vue'

// Assets
import dateFormat from 'dateformat'

/* Props List
@isSender {Boolean} sets if the message was sent or received by the user (which determines the layout)
@authorName {String} sets the author initial that will be used to identify the messages's sender
@content {String} sets the message content
@date {Date} sets the message date
*/

// Props
const props = defineProps({
  isSender: Boolean,
  authorName: String,
  content: String,
  date: Date,
})

// Refs
const formattedDate = computed(() => {
  // check if the date is recent
  if (
    dateFormat(props.date, 'DDDD').includes('Today') ||
    dateFormat(props.date, 'DDDD').includes('Yesterday')
  ) {
    return dateFormat(props.date, 'DDDD, H:MM')
    // check if the date is from the same year as the current one
  } else if (new Date().getFullYear() === new Date(props.date).getFullYear()) {
    return dateFormat(props.date, 'DDDD, mmmm dS, H:MM')
  } else {
    return dateFormat(props.date, 'DDDD, mmmm dS, yyyy, H:MM')
  }
})
</script>

<style lang="scss" scoped>
.message-item {
  min-width: 0;
  max-width: 80%;
  display: flex;
  align-items: start;
  gap: 0.75rem;

  .author-initial {
    width: 2.25rem;
    height: 2.25rem;
    aspect-ratio: 1;
    display: flex;
    justify-content: center;
    align-items: center;

    padding: 0.5rem;
    background-color: $terracotta-600;
    border-radius: 50%;

    @include Fraunces-500-Regular;
    font-size: 0.9rem;
    color: $neutral-0;
  }

  .content-wrapper {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.25rem;

    .content {
      padding: 0.75rem;
      background-color: $neutral-300;
      border-radius: 10px 10px 10px 0;

      @include DMSans-500-Regular;
      color: $neutral-900;
      font-size: 0.9rem;
    }

    .date {
      @include DMMono-400-Regular;
      font-size: 0.7rem;
      letter-spacing: 0.025rem;
      color: $neutral-500;
      align-self: flex-start;
    }
  }

  &.is-sender {
    margin-left: auto;

    .author-initial {
      background-color: $neutral-900;
      order: 2;
    }

    .content-wrapper {
      order: 1;

      .content {
        border-radius: 10px 10px 0 10px;
        background-color: $neutral-900;

        color: $neutral-0;
      }

      .date {
        align-self: flex-end;
      }
    }
  }
}
</style>
