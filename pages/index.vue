<template>
  <AppsList :page-number="pageNumber" />
</template>

<script setup lang="ts">
const { setPageSeo, absoluteUrl } = useSeo()

const route = useRoute()

const pageNumber = computed(() => {
  const raw = route.params.page
  const value = Array.isArray(raw) ? raw[0] : raw
  const parsed = Number.parseInt(value ?? '', 10)
  return Number.isNaN(parsed) ? 1 : parsed
})

// SEO
const SITE_TITLE = 'Games & Apps for AYN Thor'
const SITE_DESCRIPTION = 'Discover games and apps that make the most of the AYN Thor dual-screen design. Companion app pairings, native Android dual-screen ports, and more.'

setPageSeo({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: '/',
  type: 'website',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: absoluteUrl('/')
  }
})
</script>
