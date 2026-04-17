<script setup>
import ExamplePageHeader from '@/components/ExamplePageHeader.vue'
import CounterPanel from '@/components/counter/CounterPanel.vue'
</script>

<template>
  <main class="min-h-screen px-6 py-10">
    <div class="mx-auto max-w-5xl">
      <ExamplePageHeader
        title="Shared Counter"
        description="Two separate components read from the same Pinia store and stay in sync."
      />

      <section class="mt-8 grid gap-6 lg:grid-cols-2">
        <CounterPanel
          title="Panel A"
          description="Use this panel to update the shared counter."
        />
        <CounterPanel
          title="Panel B"
          description="This panel shows the same state from the same store."
        />
      </section>
    </div>
  </main>
</template>
