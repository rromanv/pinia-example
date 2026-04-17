import { createRouter, createWebHistory } from 'vue-router'

import AuthDashboardPage from '@/views/AuthDashboardPage.vue'
import HomePage from '@/views/HomePage.vue'
import ProductsApiPage from '@/views/ProductsApiPage.vue'
import SharedCounterPage from '@/views/SharedCounterPage.vue'
import ShoppingCartPage from '@/views/ShoppingCartPage.vue'
import ThemePreferencesPage from '@/views/ThemePreferencesPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/shared-counter',
    name: 'shared-counter',
    component: SharedCounterPage,
  },
  {
    path: '/theme-preferences',
    name: 'theme-preferences',
    component: ThemePreferencesPage,
  },
  {
    path: '/shopping-cart',
    name: 'shopping-cart',
    component: ShoppingCartPage,
  },
  {
    path: '/products-api',
    name: 'products-api',
    component: ProductsApiPage,
  },
  {
    path: '/auth-dashboard',
    name: 'auth-dashboard',
    component: AuthDashboardPage,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
