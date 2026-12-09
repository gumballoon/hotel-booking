<template>
  <nav class="nav-bar" :class="{ 'is-nav-opened': isNavOpened }">
    <!-- Header -->
    <header>
      <!-- Logo -->
      <img :src="logo" alt="Maison Soleil" />
      <!-- Open/Close Button -->
      <button
        class="button"
        :aria-label="isNavOpened ? 'Close menu' : 'Open menu'"
        :aria-expanded="isNavOpened"
        @click="isNavOpened = !isNavOpened"
      >
        <img :src="buttonSrc" alt="" />
      </button>
    </header>

    <div class="content">
      <!-- Body -->
      <main>
        <!-- Nav Entries -->
        <div class="nav-entries">
          <nav-entry
            v-for="(entry, index) in entries"
            :key="index"
            :notifications="entry.route === '/messages' ? messagesStore.notifications : 0"
            v-bind="entry"
            @clicked="isNavOpened = false"
          />
        </div>
        <!-- Nav Weather -->
        <nav-weather />
      </main>

      <!-- Footer -->
      <footer>
        <span>Est. 1987</span>
        <span> Maison Soleil · 12 Rue des Oliviers · Cassis</span>
        <span>© {{ new Date().getFullYear() }} Maison Soleil</span>
      </footer>
    </div>
  </nav>
</template>

<script setup>
/*************************************************
 *                 I M P O R T S                  *
 *************************************************/
// Components
import NavEntry from '@/components/nav/NavEntry.vue'
import NavWeather from '@/components/nav/NavWeather.vue'
// Vue
import { ref, computed } from 'vue'
// Assets
import iconMenu from '@/assets/images/icon-menu.svg'
import iconClose from '@/assets/images/icon-close.svg'
// Store
import { useMessagesStore } from '@/store/messagesStore.js'
const messagesStore = useMessagesStore()

/* Props List
@logo {String} sets the logo image source
@entries {Array} sets the nav entries - each entry is bound to a NavEntry
	- icon {Object} sets the entry icon component
	- label {String} sets the entry label
	- notifications {Number} sets the notifications chip count
	- route {String} sets the entry route
*/

// Props
defineProps({
  logo: String,
  entries: Array,
})

// Refs
const isNavOpened = ref(false)

// Computed
const buttonSrc = computed(() => (isNavOpened.value ? iconClose : iconMenu))
</script>

<style lang="scss" scoped>
.nav-bar {
  position: relative;
  width: 100%;
  max-width: 666px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 1.25rem 1.75rem;

    .button {
      width: 2rem;
      height: 2rem;
      display: flex;
      align-items: center;
      justify-content: center;

      background-color: $neutral-0;
      border-radius: 0.25rem;
      border: 2px solid $neutral-400;

      @media (hover: hover) {
        &:hover {
          cursor: pointer;
          border-color: $neutral-500;
          transition: border-color 150ms ease-in-out;
        }
      }

      @media (min-width: 1024px) {
        display: none;
      }
    }
  }

  .content {
    flex: 1;
    display: none;
    margin: 0 auto;

    main {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 1rem 0;

      border-top: 1px solid $neutral-400;
      border-bottom: 1px solid $neutral-400;

      .nav-entries {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
    }

    footer {
      display: flex;
      flex-direction: column;
      padding-top: 1rem;
      gap: 8px;

      @include DMMono-400-Regular;
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.05rem;
      color: $neutral-600;
    }

    @media (min-width: 1024px) {
      display: flex;
      flex-direction: column;
    }
  }

  &.is-nav-opened {
    // 1023.98px, not 1024px: with 1024px both this and the desktop min-width: 1024px rules match at exactly 1024px.
    @media (max-width: 1023.98px) {
      header {
        position: fixed;
        max-width: 666px;
        z-index: 10;
        background-color: $neutral-300;
      }
      .content {
        position: fixed;
        inset: 3.9rem 0 0 0;
        z-index: 10;
        max-width: 666px;
        min-height: calc(100vh - 3.9rem);

        display: flex;
        flex-direction: column;
        padding: 1.25rem 0.75rem;
        background-color: $neutral-300;
      }
    }
  }

  @media (min-width: 1024px) {
    width: 16rem;
    min-height: 100vh;
    margin: 0;
    padding: 1.25rem 0.75rem;
    border-right: 1px solid $neutral-400;

    header {
      padding: 0 0 1.5rem;
    }
  }
}
</style>
