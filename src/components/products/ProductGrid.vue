<script setup>
import { storeToRefs } from 'pinia'

import StatusBanner from '@/components/products/StatusBanner.vue'
import { useProductsStore } from '@/stores/products'

const productsStore = useProductsStore()
const { products, isLoading, error } = storeToRefs(productsStore)
</script>

<template>
  <section class="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 class="text-xl font-semibold text-stone-900">Products</h2>
      <button
        class="rounded-md border border-amber-700 bg-amber-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-800"
        @click="productsStore.fetchProducts"
      >
        Reload Products
      </button>
    </div>

    <div class="mt-6 grid gap-4">
      <StatusBanner v-if="isLoading" label="Loading products from the API..." />
      <StatusBanner v-if="error" :label="error" tone="error" />
    </div>

    <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <article
        v-for="product in products"
        :key="product.id"
        class="rounded-md border border-stone-200 p-5"
      >
        <div class="flex items-start justify-between gap-4">
          <h3 class="line-clamp-2 text-lg font-semibold text-stone-900">
            {{ product.title }}
          </h3>
          <div class="text-sm font-medium text-stone-700">
            ${{ product.price }}
          </div>
        </div>
        <p class="mt-3 line-clamp-3 text-sm leading-6 text-stone-600">
          {{ product.description }}
        </p>
        <p class="mt-4 text-sm text-stone-500">
          Category: {{ product.category }}
        </p>
      </article>
    </div>
  </section>
</template>
