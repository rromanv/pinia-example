<script setup>
import { storeToRefs } from 'pinia'

import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const { items } = storeToRefs(cartStore)
</script>

<template>
  <section class="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
    <div class="flex items-center justify-between gap-4">
      <h2 class="text-xl font-semibold text-stone-900">Cart Items</h2>
      <button
        class="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-stone-50"
        @click="cartStore.clearCart"
      >
        Clear Cart
      </button>
    </div>

    <div class="mt-6 overflow-x-auto">
      <table class="min-w-full text-left text-sm text-stone-700">
        <thead class="text-stone-500">
          <tr>
            <th class="pb-3">Product</th>
            <th class="pb-3">Quantity</th>
            <th class="pb-3">Subtotal</th>
            <th class="pb-3">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="items.length === 0">
            <td colspan="4" class="py-6 text-stone-500">
              Add a product to create cart state.
            </td>
          </tr>
          <tr
            v-for="item in items"
            :key="item.id"
            class="border-t border-stone-200"
          >
            <td class="py-4">{{ item.title }}</td>
            <td class="py-4">{{ item.quantity }}</td>
            <td class="py-4">${{ (item.price * item.quantity).toFixed(2) }}</td>
            <td class="py-4">
              <button
                class="text-stone-700 underline-offset-2 hover:underline"
                @click="cartStore.removeFromCart(item.id)"
              >
                Remove
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
