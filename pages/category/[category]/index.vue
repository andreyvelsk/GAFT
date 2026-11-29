<template>
  <AppsList
    :page-number="1"
    :category="category"
  />
</template>

<script setup lang="ts">
import { getCategoryLabel } from '~/lib/categories'

const { setPageSeo, absoluteUrl } = useSeo()

const route = useRoute()

const rawCategory = route.params.category
const category = (Array.isArray(rawCategory) ? rawCategory[0] : rawCategory) ?? ''

const label = getCategoryLabel(category)
const title = `${label} for AYN Thor — Games & Apps`
const description = `All ${label} that make the most of the AYN Thor dual-screen handheld — companion app pairings, native dual-screen ports and more.`

// SEO
setPageSeo({
  title,
  description,
  path: `/category/${category}`,
  type: 'website',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: absoluteUrl(`/category/${category}`)
  }
})
</script>
