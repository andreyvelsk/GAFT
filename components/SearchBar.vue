<template>
  <div class="relative">
    <div class="relative">
      <svg
        class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <input
        ref="inputEl"
        :value="modelValue"
        type="text"
        placeholder="Search games and apps..."
        class="w-full pl-10 pr-4 py-3 bg-surface-200 border border-gray-700 rounded-xl text-gray-200 placeholder-gray-500 appearance-none focus:outline-none focus:bg-surface-200 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-[border-color,box-shadow] duration-200"
        @input="onInput"
        @blur="open = false"
      >
      <!-- Clear button -->
      <button
        v-if="modelValue"
        class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
        aria-label="Clear search"
        @click="emit('update:modelValue', '')"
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
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <!-- Tag suggestions -->
    <Transition name="dropdown">
      <ul
        v-if="open && suggestions.length > 0"
        class="absolute z-20 mt-2 w-full max-h-72 overflow-y-auto rounded-xl bg-surface-200 border border-gray-700 shadow-lg shadow-black/40 py-1"
      >
        <li
          v-for="tag in suggestions"
          :key="tag"
          class="flex items-center gap-2 px-3 py-2 text-sm text-gray-200 cursor-pointer hover:bg-surface-100 hover:text-white transition-colors"
          @mousedown.prevent="selectTag(tag)"
        >
          <span class="text-gray-500 font-mono text-xs">#</span>
          <span>{{ tag }}</span>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ALL_TAGS } from '~/lib/tags'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const inputEl = ref<HTMLInputElement | null>(null)

// Whether the suggestions dropdown is currently visible
const open = ref(false)

// Tags from the vocabulary that match the current query (case-insensitive substring)
const suggestions = computed<string[]>(() => {
  const query = props.modelValue.trim().toLowerCase()
  if (!query) return []
  return ALL_TAGS
    .filter((tag) => tag.includes(query))
    .slice(0, 8)
})

function onInput(event: Event): void {
  const target = event.target
  if (target instanceof HTMLInputElement) {
    emit('update:modelValue', target.value)
  }
  open.value = true
}

// Selecting a tag fills the input with the full tag value, which triggers the
// existing search logic downstream (no changes to how search works).
function selectTag(tag: string): void {
  emit('update:modelValue', tag)
  open.value = false
}

// Flag shared across page navigations: was the search input focused
// right before the current component instance was unmounted?
const searchFocusPending = useState<boolean>('search-focus-pending', () => false)

onBeforeUnmount(() => {
  if (import.meta.client === true && document.activeElement === inputEl.value) {
    searchFocusPending.value = true
  }
})

onMounted(() => {
  if (import.meta.client === true && searchFocusPending.value) {
    searchFocusPending.value = false
    inputEl.value?.focus()
    // Move the caret to the end of the input
    const len = props.modelValue.length
    inputEl.value?.setSelectionRange(len, len)
  }
})
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>