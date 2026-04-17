<script setup>
import { storeToRefs } from 'pinia'

import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const { isAuthenticated, user } = storeToRefs(authStore)
</script>

<template>
  <section class="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
    <h2 class="text-xl font-semibold text-stone-900">Login</h2>

    <div class="mt-6 flex flex-wrap gap-3">
      <button
        class="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-stone-50"
        @click="authStore.loginAsStudent"
      >
        Login as Student
      </button>
      <button
        class="rounded-md border border-amber-700 bg-amber-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-800"
        @click="authStore.loginAsAdmin"
      >
        Login as Admin
      </button>
      <button
        class="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-stone-50"
        @click="authStore.logout"
      >
        Logout
      </button>
    </div>

    <div
      class="mt-6 rounded-md border border-stone-200 bg-stone-50 p-4 text-sm text-stone-600"
    >
      <span v-if="isAuthenticated"
        >Current user: {{ user.name }} ({{ user.role }})</span
      >
      <span v-else>No active session.</span>
    </div>
  </section>
</template>
