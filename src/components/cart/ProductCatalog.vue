<script setup>
import { useCartStore } from '@/stores/cart'

const products = [
  { id: 1, title: 'Wireframe Kit', price: 24 },
  { id: 2, title: 'Design Tokens Pack', price: 36 },
  { id: 3, title: 'Accessibility Checklist', price: 18 },
  { id: 4, title: 'Prototype Slides', price: 42 },
]

const cartStore = useCartStore()
</script>

<template>
  <section class="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
    <h2 class="text-xl font-semibold text-stone-900">Products</h2>

    <div class="mt-6 grid gap-4 md:grid-cols-2">
      <article
        v-for="product in products"
        :key="product.id"
        class="rounded-md border border-stone-200 p-5"
      >
        <h3 class="text-lg font-semibold text-stone-900">
          {{ product.title }}
        </h3>
        <p class="mt-2 text-sm text-stone-600">Price: ${{ product.price }}</p>
        <div class="mt-5 flex items-center justify-between">
          <button
            class="rounded-md border border-amber-700 bg-amber-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-800"
            @click="cartStore.addToCart(product)"
          >
            Add to Cart
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
