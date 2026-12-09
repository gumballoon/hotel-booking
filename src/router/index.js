import { createRouter, createWebHistory } from 'vue-router'

// Components
import AroundTown from '@/views/AroundTown.vue'
import MessagesBoard from '@/views/MessagesBoard.vue'
import TheBreakfast from '@/views/TheBreakfast.vue'
import TheHouse from '@/views/TheHouse.vue'
import YourStay from '@/views/YourStay.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/town', component: AroundTown },
    { path: '/messages', component: MessagesBoard },
    { path: '/breakfast', component: TheBreakfast },
    { path: '/house', component: TheHouse },
    { path: '/stay', component: YourStay },
    // catchall route
    { path: '/:notFound(.*)', redirect: '/stay' },
  ],
  // to rename the default class .router-link-active
  linkActiveClass: 'is-selected',
})

export default router
