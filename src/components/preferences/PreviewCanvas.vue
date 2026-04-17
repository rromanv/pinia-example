<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'

import { usePreferencesStore } from '@/stores/preferences'

const preferencesStore = usePreferencesStore()
const { isDark, fontSize, reducedMotion } = storeToRefs(preferencesStore)
const showDetails = ref(false)

const fontSizeClasses = {
  14: 'text-[14px]',
  15: 'text-[15px]',
  16: 'text-base',
  17: 'text-[17px]',
  18: 'text-lg',
  19: 'text-[19px]',
  20: 'text-xl',
  21: 'text-[21px]',
  22: 'text-[22px]',
}

const previewFontClass = computed(
  () => fontSizeClasses[fontSize.value] || 'text-base',
)

const detailsStateClass = computed(() =>
  showDetails.value
    ? 'grid-rows-[1fr] opacity-100'
    : 'grid-rows-[0fr] opacity-0',
)

const detailBarWidthClass = computed(() =>
  showDetails.value ? 'w-full' : 'w-[32%]',
)
</script>

<template>
  <section
    class="rounded-lg border border-stone-200 bg-white p-6 text-stone-900 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100"
    :class="
      reducedMotion ? 'transition-none' : 'transition-colors duration-150'
    "
  >
    <div :class="previewFontClass">
      <h2 class="text-xl font-semibold">Preview</h2>

      <p
        class="mt-3 max-w-2xl text-sm leading-6 text-stone-600 dark:text-stone-300"
      >
        The values below come from the same store as the controls.
      </p>

      <dl class="mt-6 grid gap-4 md:grid-cols-3">
        <div
          class="rounded-md border border-stone-200 bg-stone-50 px-4 py-3 dark:border-stone-700 dark:bg-stone-800"
        >
          <dt class="text-sm text-stone-600 dark:text-stone-300">Theme</dt>
          <dd class="mt-1 font-medium">{{ isDark ? 'Dark' : 'Light' }}</dd>
        </div>
        <div
          class="rounded-md border border-stone-200 bg-stone-50 px-4 py-3 dark:border-stone-700 dark:bg-stone-800"
        >
          <dt class="text-sm text-stone-600 dark:text-stone-300">Body size</dt>
          <dd class="mt-1 font-medium">{{ fontSize }}px</dd>
        </div>
        <div
          class="rounded-md border border-stone-200 bg-stone-50 px-4 py-3 dark:border-stone-700 dark:bg-stone-800"
        >
          <dt class="text-sm text-stone-600 dark:text-stone-300">Motion</dt>
          <dd class="mt-1 font-medium">
            {{ reducedMotion ? 'Reduced' : 'Standard' }}
          </dd>
        </div>
      </dl>

      <div class="mt-6 border-t border-stone-200 pt-6 dark:border-stone-700">
        <button
          class="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200 dark:hover:bg-stone-800"
          @click="showDetails = !showDetails"
        >
          {{ showDetails ? 'Hide preview details' : 'Show preview details' }}
        </button>

        <div
          class="grid overflow-hidden"
          :class="[
            detailsStateClass,
            reducedMotion
              ? ''
              : 'transition-[grid-template-rows,opacity] duration-1000 ease-out',
          ]"
        >
          <div class="min-h-0">
            <div
              class="mt-4 rounded-md border border-stone-200 bg-stone-50 p-4 dark:border-stone-700 dark:bg-stone-800"
            >
              <h3
                class="text-base font-medium text-stone-900 dark:text-stone-100"
              >
                Motion demo
              </h3>
              <p
                class="mt-2 text-sm leading-6 text-stone-600 dark:text-stone-300"
              >
                With reduced motion off, this panel opens with a short
                transition. With reduced motion on, it opens instantly.
              </p>
              <div
                class="mt-4 flex items-center gap-3 text-sm text-stone-600 dark:text-stone-300"
              >
                <div
                  class="h-2 flex-1 rounded-sm bg-stone-200 dark:bg-stone-700"
                >
                  <div
                    class="h-2 rounded-sm bg-amber-700"
                    :class="[
                      detailBarWidthClass,
                      reducedMotion
                        ? ''
                        : 'transition-[width] duration-1000 ease-out',
                    ]"
                  />
                </div>
                <span>{{ reducedMotion ? 'Instant' : 'Animated' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
