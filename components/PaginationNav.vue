<template>
  <nav
    v-if="totalPages > 1"
    class="flex items-center justify-center gap-1 sm:gap-2"
    aria-label="Pagination"
  >
    <!-- Previous Button -->
    <NuxtLink
      v-if="currentPage > 1"
      :to="currentPage === 2 ? '/' : `/page/${currentPage - 1}`"
      class="flex items-center gap-1 px-2 sm:px-4 py-2 rounded-lg bg-surface-200 border border-gray-700 text-gray-300 hover:border-blue-500/30 hover:text-blue-400 transition-all"
      :aria-label="`Go to page ${currentPage - 1}`"
    >
      <svg
        class="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M15 19l-7-7 7-7"
        />
      </svg>
      <span class="hidden sm:inline">Previous</span>
    </NuxtLink>

    <!-- Page Numbers -->
    <div class="flex items-center gap-1">
      <template
        v-for="(page, index) in visiblePages"
        :key="`${page}-${index}`"
      >
        <span
          v-if="page === 'ellipsis'"
          class="min-w-9 sm:min-w-10 h-9 sm:h-10 flex items-center justify-center text-sm text-gray-500 select-none"
          aria-hidden="true"
        >
          …
        </span>
        <button
          v-else
          class="min-w-9 sm:min-w-10 h-9 sm:h-10 rounded-lg text-sm font-medium transition-all"
          :class="page === currentPage
            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
            : 'bg-surface-200 border border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-200'"
          :aria-label="`Go to page ${page}`"
          :aria-current="page === currentPage ? 'page' : undefined"
          @click="emit('changePage', page)"
        >
          {{ page }}
        </button>
      </template>
    </div>

    <!-- Next Button -->
    <NuxtLink
      v-if="currentPage < totalPages"
      :to="`/page/${currentPage + 1}`"
      class="flex items-center gap-1 px-2 sm:px-4 py-2 rounded-lg bg-surface-200 border border-gray-700 text-gray-300 hover:border-blue-500/30 hover:text-blue-400 transition-all"
      :aria-label="`Go to page ${currentPage + 1}`"
    >
      <span class="hidden sm:inline">Next</span>
      <svg
        class="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 5l7 7-7 7"
        />
      </svg>
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{
  currentPage: number
  totalPages: number
}>()

const emit = defineEmits<{
  changePage: [page: number]
}>()

// Show fewer page numbers on small screens so the nav fits without overflowing.
const isMobile = ref(false)

function updateIsMobile(): void {
  isMobile.value = window.innerWidth < 640
}

onMounted(() => {
  updateIsMobile()
  window.addEventListener('resize', updateIsMobile)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateIsMobile)
})

type PageItem = number | 'ellipsis'

const visiblePages = computed<PageItem[]>(() => {
  const total = props.totalPages
  const current = props.currentPage
  const maxVisible = isMobile.value ? 3 : 5

  const pages: PageItem[] = []

  // Window of pages around the current page
  let start = Math.max(1, current - Math.floor(maxVisible / 2))
  const end = Math.min(total, start + maxVisible - 1)
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }

  // Always show the first page
  if (start > 1) {
    pages.push(1)
    if (start > 2) {
      pages.push('ellipsis')
    }
  }

  // Window
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  // Always show the last page so users know the total page count
  if (end < total) {
    if (end < total - 1) {
      pages.push('ellipsis')
    }
    pages.push(total)
  }

  return pages
})
</script>