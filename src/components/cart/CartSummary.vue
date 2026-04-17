<script setup>
import { storeToRefs } from 'pinia'

import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const { items, totalItems, totalPrice } = storeToRefs(cartStore)
</script>

<template>
  <section class="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
    <h2 class="text-xl font-semibold text-stone-900">Order Summary</h2>

    <div class="mt-6 grid gap-4 sm:grid-cols-2">
      <div class="rounded-md border border-stone-200 bg-stone-50 p-4">
        <p class="text-sm text-stone-600">Items</p>
        <p class="mt-2 text-3xl font-semibold text-stone-950">
          {{ totalItems }}
        </p>
      </div>
      <div class="rounded-md border border-stone-200 bg-stone-50 p-4">
        <p class="text-sm text-stone-600">Total</p>
        <p class="mt-2 text-3xl font-semibold text-stone-950">
          ${{ totalPrice.toFixed(2) }}
        </p>
      </div>
    </div>

    <ul class="mt-6 space-y-3 text-sm text-stone-600">
      <li v-if="items.length === 0">The cart is empty.</li>
      <li
        v-for="item in items"
        :key="item.id"
        class="flex items-center justify-between gap-4"
      >
        <span>{{ item.title }} x {{ item.quantity }}</span>
        <span>${{ (item.price * item.quantity).toFixed(2) }}</span>
      </li>
    </ul>
  </section>
</template>
