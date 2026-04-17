<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  dark: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <header>
    <RouterLink
      to="/"
      class="text-sm text-stone-600 underline-offset-2 hover:underline"
      :class="dark ? 'dark:text-stone-300' : ''"
    >
      Back to examples
    </RouterLink>
    <h1 class="mt-4 text-3xl font-semibold">{{ title }}</h1>
    <p
      class="mt-2 max-w-3xl text-sm leading-6 text-stone-600"
      :class="dark ? 'dark:text-stone-300' : ''"
    >
      {{ description }}
    </p>
  </header>
</template>
