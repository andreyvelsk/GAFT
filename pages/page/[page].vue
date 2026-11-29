<template>
  <AppsList :page-number="pageNumber" />
</template>

<script setup lang="ts">
const { setPageSeo } = useSeo()

const route = useRoute()

const pageNumber = computed(() => {
  const raw = route.params.page
  const value = Array.isArray(raw) ? raw[0] : raw
  const parsed = Number.parseInt(value ?? '', 10)
  return Number.isNaN(parsed) ? 1 : parsed
})

// SEO — /page/1 duplicates `/`, so it canonicalizes to `/`.
// Pages N ≥ 2 are noindex,follow to avoid indexing pagination duplicates.
const isFirstPage = pageNumber.value === 1
const description = `Games & Apps for AYN Thor — page ${pageNumber.value}. Companion app pairings, dual-screen Android ports, and game setups for the AYN Thor handheld.`

setPageSeo({
  title: `Page ${pageNumber.value}`,
  description,
  path: isFirstPage ? '/' : `/page/${pageNumber.value}`,
  type: 'website',
  noindex: !isFirstPage
})
</script>
