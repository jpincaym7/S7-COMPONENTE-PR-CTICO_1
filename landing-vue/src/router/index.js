import { createRouter, createWebHistory } from 'vue-router'
import AppLanding from '../views/AppLanding.vue'
import DesignSystem from '../views/DesignSystem.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: AppLanding
    },
    {
      path: '/design-system',
      name: 'design-system',
      component: DesignSystem
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return savedPosition || { top: 0 }
  }
})

export default router
