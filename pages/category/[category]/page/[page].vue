<template>
  <AppsList
    :page-number="pageNumber"
    :category="category"
  />
</template>

<script setup lang="ts">
import { getCategoryLabel } from '~/lib/categories'

const { setPageSeo } = useSeo()

const route = useRoute()

const rawCategory = route.params.category
const category = (Array.isArray(rawCategory) ? rawCategory[0] : rawCategory) ?? ''

const pageNumber = computed(() => {
  const raw = route.params.page
  const value = Array.isArray(raw) ? raw[0] : raw
  const parsed = Number.isNaN(Number.parseInt(value ?? '', 10)) ? undefined : Number.parseInt(value ?? '', 10)
  return parsed ?? 1
})

const label = getCategoryLabel(category)

// SEO — /category/x/page/1 duplicates /category/x (canonical points there).
// Pages N ≥ 2 are noindex,follow to avoid indexing pagination duplicates.
const isFirstPage = pageNumber.value === 1
const description = `${label} for AYN Thor — page ${pageNumber.value}. Dual-screen ports, companion apps and game setups for the handheld.`

setPageSeo({
  title: `Page ${pageNumber.value} — ${label}`,
  description,
  path: isFirstPage ? `/category/${category}` : `/category/${category}/page/${pageNumber.value}`,
  type: 'website',
  noindex: !isFirstPage
})
</script>
