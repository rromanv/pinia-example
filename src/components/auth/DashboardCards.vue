<script setup>
import { storeToRefs } from 'pinia'

import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const { canEdit, isAdmin, isAuthenticated } = storeToRefs(authStore)

const cards = [
  {
    title: 'Announcements',
    description: 'Visible to any logged-in user.',
    visible: () => isAuthenticated.value,
  },
  {
    title: 'Content Editor',
    description: 'Visible when the store says the user can edit.',
    visible: () => canEdit.value,
  },
  {
    title: 'Admin Analytics',
    description: 'Visible only to admins.',
    visible: () => isAdmin.value,
  },
]
</script>

<template>
  <section class="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
    <h2 class="text-xl font-semibold text-stone-900">Dashboard</h2>
    <div class="mt-6 grid gap-4 md:grid-cols-3">
      <article
        v-for="card in cards.filter((card) => card.visible())"
        :key="card.title"
        class="rounded-md border border-stone-200 p-5"
      >
        <h3 class="text-lg font-semibold text-stone-900">{{ card.title }}</h3>
        <p class="mt-2 text-sm leading-6 text-stone-600">
          {{ card.description }}
        </p>
      </article>
      <article
        v-if="!isAuthenticated"
        class="rounded-md border border-dashed border-stone-300 p-5 text-sm text-stone-500 md:col-span-3"
      >
        Log in to reveal dashboard sections controlled by the Pinia auth store.
      </article>
    </div>
  </section>
</template>
