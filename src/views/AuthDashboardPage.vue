<script setup>
import ExamplePageHeader from '@/components/ExamplePageHeader.vue'
import DashboardCards from '@/components/auth/DashboardCards.vue'
import LoginPanel from '@/components/auth/LoginPanel.vue'
</script>

<template>
  <main class="min-h-screen px-6 py-10">
    <div class="mx-auto max-w-5xl">
      <ExamplePageHeader
        title="Auth Dashboard"
        description="The store controls who is logged in and which parts of the page are visible."
      />

      <div class="mt-8 grid gap-6">
        <LoginPanel />
        <DashboardCards />
      </div>
    </div>
  </main>
</template>
