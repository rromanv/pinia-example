<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  tone: {
    type: String,
    default: 'neutral',
  },
})

const toneClasses = {
  neutral: 'border-stone-200 bg-stone-50 text-stone-700',
  error: 'border-red-300 bg-red-100 text-red-800',
}
</script>

<template>
  <div class="rounded-md border px-4 py-3 text-sm" :class="toneClasses[tone]">
    {{ label }}
  </div>
</template>
