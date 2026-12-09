<template>
  <div class="message-chat" ref="chatRef">
    <!-- Message Item (id is pulled out so it's only the key, not passed down as an attribute) -->
    <message-item v-for="{ id, ...message } in messagesStore.messages" v-bind="message" :key="id" />

    <!-- Form -->
    <form @submit.prevent="handleSubmit">
      <!-- Input -->
      <input
        type="text"
        placeholder="Write a message..."
        aria-label="Message"
        v-model="userMessage"
        @blur="handleBlur"
      />

      <!-- Button -->
      <button-generic type="secondary" label="Send" :disabled="!isInputValid" />
    </form>
  </div>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import MessageItem from '@/components/messages/MessageItem.vue'
import ButtonGeneric from '@/components/ButtonGeneric.vue'

// Vue
import { computed, onMounted, ref, watch } from 'vue'

// Store
import { useMessagesStore } from '@/store/messagesStore'
const messagesStore = useMessagesStore()

// Refs
const userMessage = ref('')
const chatRef = ref(null)

// Computed
const isInputValid = computed(() => {
  return Boolean(userMessage.value.trim().length)
})

// Functions
function handleBlur() {
  if (!isInputValid.value) userMessage.value = ''
}

function handleSubmit() {
  if (!isInputValid.value) return
  messagesStore.addMessage({
    isSender: true,
    authorName: 'Lucia',
    content: userMessage.value.trim(),
    date: new Date(),
  })
  userMessage.value = ''

  setTimeout(() => {
    if (messagesStore.messages[messagesStore.messages.length - 1].isSender) sendAutomaticMessage()
  }, 6000)
}

function sendAutomaticMessage() {
  messagesStore.addMessage({
    isSender: false,
    authorName: 'Margaux',
    content:
      "[Automatic message] I'm currently out buying groceries. I'll get back to you as soon as I'm home. Thank you.",
    date: new Date(),
  })
}

function scrollToTheForm() {
  chatRef.value.scrollTop = chatRef.value.scrollHeight
}

// Watchers
watch(
  () => messagesStore.messages.length,
  () => scrollToTheForm(),
  { flush: 'post' },
)

onMounted(() => {
  messagesStore.resetNotifications()
  scrollToTheForm()
})
</script>

<style lang="scss" scoped>
.message-chat {
  width: 100%;
  max-height: calc(100vh - calc(90px + 69.6px + 2rem + 3rem));
  min-height: 20rem;
  overflow-y: auto;

  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 1.5rem;

  background-color: $neutral-0;
  border: 1px solid $neutral-300;
  border-radius: 20px;
  box-shadow: 0px 0px 1px 0px $neutral-400;

  form {
    width: 100%;
    display: flex;
    gap: 1rem;

    input {
      width: 100%;
      padding: 0.5rem 0.75rem;
      background-color: $neutral-300;
      border-radius: 25px;
      border: 1px solid $neutral-400;

      @include DMSans-500-Regular;
      color: $neutral-900;
      font-size: 0.9rem;

      &::placeholder {
        color: $neutral-500;
      }

      &:focus-visible {
        outline: none;
        border-color: $neutral-500;
      }
    }

    button {
      padding: 0.5rem 1.25rem;
      background-color: $neutral-900;
      border-radius: 20px;
      border: none;

      @include DMSans-500-Regular;
      color: $neutral-0;
      font-size: 0.9rem;
      font-weight: 600;
    }
  }

  @media (min-width: 1024px) {
    max-height: calc(100vh - calc(2rem + 69.6px + 2rem + 3rem));
  }
}
</style>
