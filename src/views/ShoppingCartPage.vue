<script setup>
import ExamplePageHeader from '@/components/ExamplePageHeader.vue'
import CartSummary from '@/components/cart/CartSummary.vue'
import CartTable from '@/components/cart/CartTable.vue'
import ProductCatalog from '@/components/cart/ProductCatalog.vue'
</script>

<template>
  <main class="min-h-screen px-6 py-10">
    <div class="mx-auto max-w-5xl">
      <ExamplePageHeader
        title="Shopping Cart"
        description="Use the store for shared cart state and derived totals."
      />

      <div class="mt-8 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div class="grid gap-6">
          <ProductCatalog />
          <CartTable />
        </div>
        <CartSummary />
      </div>
    </div>
  </main>
</template>
