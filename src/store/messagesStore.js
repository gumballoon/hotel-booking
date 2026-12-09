import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMessagesStore = defineStore('messages', () => {
  // State
  const messages = ref([
    {
      id: 1,
      isSender: false,
      authorName: 'Margaux',
      content: "Bienvenue, Lucia! Let me know when you're close and I'll put the kettle on.",
      date: new Date('2026-12-02T12:07:31.539Z'),
    },
    {
      id: 2,
      isSender: true,
      authorName: 'Lucia',
      content: 'Just landed. Should be there by 15:00!',
      date: new Date('2026-12-02T12:29:31.539Z'),
    },
    {
      id: 3,
      isSender: false,
      authorName: 'Margaux',
      content:
        'Wonderful. The shutters are open and Poivre is already waiting in the hall for you.',
      date: new Date('2026-12-02T12:31:31.539Z'),
    },
  ])
  const notifications = ref(1)
  let nextId = messages.value.length + 1

  // Actions
  function addMessage(message) {
    messages.value.push({ id: nextId++, ...message })
  }
  function addNotification() {
    notifications.value += 1
  }
  function resetNotifications() {
    notifications.value = 0
  }

  return { messages, notifications, addMessage, addNotification, resetNotifications }
})
