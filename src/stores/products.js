import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useFetch } from '@vueuse/core'

export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const isLoading = ref(false)
  const error = ref('')

  async function fetchProducts() {
    isLoading.value = true
    error.value = ''

    try {
      const { data, error: fetchError } = await useFetch(
        'https://fakestoreapi.com/products?limit=6',
      )
        .get()
        .json()

      if (fetchError.value || !Array.isArray(data.value)) {
        throw new Error('Request failed')
      }

      products.value = data.value
    } catch {
      error.value = 'Could not load the products. Try refreshing the page.'
    } finally {
      isLoading.value = false
    }
  }

  return { products, isLoading, error, fetchProducts }
})
