<script setup>
import { storeToRefs } from 'pinia'

import ExamplePageHeader from '@/components/ExamplePageHeader.vue'
import PreviewCanvas from '@/components/preferences/PreviewCanvas.vue'
import ThemeToolbar from '@/components/preferences/ThemeToolbar.vue'
import { usePreferencesStore } from '@/stores/preferences'

const preferencesStore = usePreferencesStore()
const { isDark } = storeToRefs(preferencesStore)
</script>

<template>
  <main
    class="min-h-screen px-6 py-10"
    :class="
      isDark ? 'dark bg-stone-950 text-stone-100' : 'bg-stone-50 text-stone-900'
    "
  >
    <div class="mx-auto max-w-5xl">
      <ExamplePageHeader
        title="Theme and Preferences"
        description="Use one store for interface settings that affect the whole application."
        :dark="isDark"
      />

      <div class="mt-8 grid gap-6">
        <ThemeToolbar />
        <PreviewCanvas />
      </div>
    </div>
  </main>
</template>
