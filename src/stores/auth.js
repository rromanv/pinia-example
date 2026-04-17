import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)

  const isAuthenticated = computed(() => user.value !== null)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const canEdit = computed(() =>
    ['admin', 'editor'].includes(user.value?.role || ''),
  )

  function loginAsStudent() {
    user.value = { name: 'Taylor Student', role: 'student' }
  }

  function loginAsAdmin() {
    user.value = { name: 'Jordan Admin', role: 'admin' }
  }

  function logout() {
    user.value = null
  }

  return {
    user,
    isAuthenticated,
    isAdmin,
    canEdit,
    loginAsStudent,
    loginAsAdmin,
    logout,
  }
})
