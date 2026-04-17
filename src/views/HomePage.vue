<script setup>
const examples = [
  {
    title: 'Shared Counter',
    description: 'Two components share one store and stay in sync.',
    to: '/shared-counter',
  },
  {
    title: 'Theme and Preferences',
    description: 'A store manages global interface settings and persistence.',
    to: '/theme-preferences',
  },
  {
    title: 'Shopping Cart',
    description: 'A store keeps cart state and derived totals in one place.',
    to: '/shopping-cart',
  },
  {
    title: 'Products API',
    description: 'A store handles fetched data, loading state, and errors.',
    to: '/products-api',
  },
  {
    title: 'Auth Dashboard',
    description:
      'A store controls user session state and role-based rendering.',
    to: '/auth-dashboard',
  },
]
</script>

<template>
  <main class="min-h-screen px-6 py-10">
    <div class="mx-auto max-w-5xl">
      <header>
        <h1 class="text-3xl font-semibold">Pinia Examples</h1>
        <p class="mt-2 max-w-3xl text-sm leading-6 text-stone-600">
          This app contains five route-based examples for teaching Pinia in Vue
          applications.
        </p>
      </header>

      <section class="mt-8 grid gap-4 md:grid-cols-2">
        <RouterLink
          v-for="example in examples"
          :key="example.to"
          :to="example.to"
          class="block rounded-lg border border-stone-200 bg-white p-6 shadow-sm transition-colors hover:border-stone-300 hover:bg-stone-50"
        >
          <h2 class="text-xl font-semibold text-stone-900">
            {{ example.title }}
          </h2>
          <p class="mt-2 text-sm leading-6 text-stone-600">
            {{ example.description }}
          </p>
        </RouterLink>
      </section>
    </div>
  </main>
</template>
