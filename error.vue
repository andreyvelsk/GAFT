<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-4 text-center">
    <p class="text-6xl font-extrabold text-white mb-4">
      {{ error.status ?? 500 }}
    </p>
    <h1 class="text-xl text-gray-300 mb-2">
      {{ error.status === 404 ? 'Page not found' : 'Something went wrong' }}
    </h1>
    <p class="text-gray-500 mb-8 max-w-md">
      {{ error.status === 404
        ? 'The page you are looking for does not exist or has been moved.'
        : 'An unexpected error occurred. Please try again later.' }}
    </p>
    <button
      class="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors"
      @click="clearError({ redirect: '/' })"
    >
      Back to home
    </button>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

useHead({
  title: props.error.status === 404
    ? '404 — Page not found'
    : `${props.error.status} — Error`
})
</script>
