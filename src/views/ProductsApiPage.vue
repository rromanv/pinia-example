<script setup>
import { onMounted } from 'vue'

import ExamplePageHeader from '@/components/ExamplePageHeader.vue'
import ProductGrid from '@/components/products/ProductGrid.vue'
import { useProductsStore } from '@/stores/products'

const productsStore = useProductsStore()

onMounted(() => {
  productsStore.fetchProducts()
})
</script>

<template>
  <main class="min-h-screen px-6 py-10">
    <div class="mx-auto max-w-5xl">
      <ExamplePageHeader
        title="Products API"
        description="The store owns request state, loaded data, and retry behavior."
      />

      <div class="mt-8">
        <ProductGrid />
      </div>
    </div>
  </main>
</template>
