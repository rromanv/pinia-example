<script setup>
import { storeToRefs } from 'pinia'

import { useCounterStore } from '@/stores/counter'

defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})

const counterStore = useCounterStore()
const { count, doubled } = storeToRefs(counterStore)
const { increment, decrement, reset } = counterStore
</script>

<template>
  <article class="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
    <h2 class="text-xl font-semibold text-stone-900">{{ title }}</h2>
    <p class="mt-2 text-sm leading-6 text-stone-600">{{ description }}</p>

    <div class="mt-6 grid gap-4 sm:grid-cols-2">
      <div class="rounded-md border border-stone-200 bg-stone-50 p-4">
        <p class="text-sm text-stone-600">Count</p>
        <p class="mt-2 text-3xl font-semibold text-stone-950">{{ count }}</p>
      </div>

      <div class="rounded-md border border-stone-200 bg-stone-50 p-4">
        <p class="text-sm text-stone-600">Doubled</p>
        <p class="mt-2 text-3xl font-semibold text-stone-950">{{ doubled }}</p>
      </div>
    </div>

    <div class="mt-6 flex flex-wrap gap-3">
      <button
        class="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-stone-50"
        @click="decrement"
      >
        Decrement
      </button>
      <button
        class="rounded-md border border-amber-700 bg-amber-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-800"
        @click="increment"
      >
        Increment
      </button>
      <button
        class="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-stone-50"
        @click="reset"
      >
        Reset
      </button>
    </div>
  </article>
</template>
