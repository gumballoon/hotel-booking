<template>
  <main>
    <!-- Nav Bar -->
    <nav-bar :logo="logo" :entries="navEntries" />

    <!-- Router View -->
    <router-view />

    <!-- Note Modal Overlay Teleport -->
    <div id="note-modal-overlay-teleport" />

    <!-- Toast Overlay Teleport (role="status" so screen readers announce the toasts) -->
    <div id="toast-overlay-teleport" role="status" />

    <!-- App Toast Container -->
    <div id="app-toast-container">
      <!-- App Toast Teleport -->
      <div id="app-toast-teleport" role="status" />
    </div>

    <!-- New Message Toast -->
    <toast-generic
      v-if="showToast"
      :key="toastKey"
      v-bind="messagesData.toastGeneric"
      to="#app-toast-teleport"
      @hideToast="showToast = false"
    />
  </main>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import NavBar from '@/components/nav/NavBar.vue'
import ToastGeneric from '@/components/ToastGeneric.vue'

// Vue & Vue Router
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()

// Data
import { data as messagesData } from '@/assets/data/views/messagesBoard'

// Store
import { useMessagesStore } from '@/store/messagesStore'
const messagesStore = useMessagesStore()

// Assets
import logo from '@/assets/images/logo.svg'
import { navEntries } from '@/assets/data/components/navEntries.js'

// Refs
const showToast = ref(false)
const toastKey = ref(0)

// Watchers
watch(
  () => messagesStore.messages.length,
  () => {
    const lastMessage = messagesStore.messages.at(-1)
    if (!lastMessage.isSender && route.path !== '/messages') {
      messagesStore.addNotification()
      // a new key forces a fresh mount, even if a toast is still showing
      toastKey.value++
      showToast.value = true
    }
  },
)
</script>

<style lang="scss">
@use '@/style/reset.scss';
@use '@/style/fonts.scss';

body {
  min-height: 100vh;
  background-color: $neutral-300;
}

// Lock the page scroll while the note modal (any size) or the mobile menu is open.
// scrollbar-gutter keeps the scrollbar's space, so the page doesn't shift sideways.
html:has(.note-modal-wrapper) {
  overflow: hidden;
  scrollbar-gutter: stable;
}

@media (max-width: 1023.98px) {
  html:has(.nav-bar.is-nav-opened) {
    overflow: hidden;
    scrollbar-gutter: stable;
  }
}

#app {
  height: 100%;
  max-width: 100rem;
  margin: auto;
}

#app > main {
  max-width: 100vw;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;

  .page-view {
    width: 100%;
    max-width: 666px;
    margin: 0 auto;
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    gap: 2rem;
    padding: 0 1.5rem 3rem;

    @media (min-width: 1024px) {
      max-width: 1300px;
      padding: 2rem 3rem 0;
      margin: 0 auto 3rem 0;
    }
  }

  #app-toast-container {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;

    display: flex;
    justify-content: flex-end;
    align-items: flex-end;
    padding: 0 1.5rem;

    pointer-events: none;

    #app-toast-teleport {
      overflow: hidden;
      pointer-events: none;
    }
  }

  @media (min-width: 1024px) {
    flex-direction: row;
    justify-content: flex-start;
  }
}
</style>
