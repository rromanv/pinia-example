<script setup>
import { storeToRefs } from 'pinia'

import { usePreferencesStore } from '@/stores/preferences'

const preferencesStore = usePreferencesStore()
const { theme, fontSize, reducedMotion } = storeToRefs(preferencesStore)
const { setTheme, setFontSize, toggleReducedMotion } = preferencesStore
</script>

<template>
  <section
    class="rounded-lg border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900"
  >
    <h2 class="text-xl font-semibold text-stone-900 dark:text-stone-100">
      Preferences
    </h2>

    <div class="mt-5 grid gap-4 md:grid-cols-3">
      <label class="block text-sm text-stone-700 dark:text-stone-300">
        <span class="mb-2 block font-medium text-stone-900 dark:text-stone-100"
          >Theme</span
        >
        <select
          class="block w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-amber-700 focus:outline-none dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100"
          :value="theme"
          @change="setTheme($event.target.value)"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>

      <label class="block text-sm text-stone-700 dark:text-stone-300">
        <span class="mb-2 block font-medium text-stone-900 dark:text-stone-100"
          >Font size</span
        >
        <input
          class="block w-full accent-amber-700"
          type="range"
          min="14"
          max="22"
          :value="fontSize"
          @input="setFontSize($event.target.value)"
        />
        <span class="mt-2 block text-sm text-stone-600 dark:text-stone-400"
          >{{ fontSize }}px</span
        >
      </label>

      <label
        class="flex items-center gap-3 rounded-md border border-stone-200 px-3 py-2 text-sm text-stone-700 dark:border-stone-700 dark:text-stone-300"
      >
        <input
          class="h-4 w-4 accent-amber-700"
          type="checkbox"
          :checked="reducedMotion"
          @change="toggleReducedMotion"
        />
        <span>Reduced motion</span>
      </label>
    </div>

    <div class="mt-4 text-sm text-stone-600 dark:text-stone-400">
      Changes are stored in the Pinia store and persisted with VueUse storage.
    </div>
  </section>
</template>
