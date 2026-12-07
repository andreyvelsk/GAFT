<template>
  <article
    v-if="article"
    class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
  >
    <!-- Back link -->
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors mb-4 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 rounded"
    >
      <svg
        class="w-4 h-4 transition-transform group-hover:-translate-x-1"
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
      Back
    </NuxtLink>

    <!-- AI-generated content disclaimer -->
    <AiGeneratedDisclaimer
      v-if="article.generated === 'ai'"
      :source="article.source"
      :project-page="article.project_page"
    />

    <!-- Article Header -->
    <header class="mb-6">
      <!-- Category & Date & Like -->
      <div class="flex flex-wrap items-center gap-3 mb-4">
        <CategoryBadge
          :category="article.category"
        />
        <span class="text-sm text-gray-500">{{ formatDate(article.date) }}</span>
        <LikeButton
          :slug="article.slug"
          variant="inline"
          class="ml-auto"
        />
      </div>

      <!-- Title -->
      <h1 class="text-3xl md:text-4xl font-extrabold text-white mb-4">
        {{ article.title }}
      </h1>

      <!-- Description -->
      <p class="text-lg text-gray-400 leading-relaxed">
        {{ article.description }}
      </p>
    </header>

    <!-- Unified action group -->
    <ProjectActions
      :source="article.source"
      :project-page="article.project_page"
      class="mb-6"
    />

    <!-- Media Carousel -->
    <div
      v-if="article.media?.length"
      class="mb-10"
    >
      <MediaCarousel :media="article.media" />
    </div>

    <div class="prose">
      <ContentRenderer :value="article">
        <template #empty>
          <div class="text-center py-12 text-gray-500">
            <p>Article content not found</p>
          </div>
        </template>
      </ContentRenderer>
    </div>

    <!-- Tags -->
    <div
      v-if="article.tags?.length"
      class="mt-10 pt-6 border-t border-gray-800"
    >
      <div class="flex flex-wrap gap-2">
        <span
          v-for="tag in article.tags"
          :key="tag"
          class="px-3 py-1 text-xs font-medium rounded-full bg-surface-200 border border-gray-700 text-gray-400"
        >
          #{{ tag }}
        </span>
      </div>
    </div>
  </article>
  <div
    v-else
    class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center"
  >
    <p class="text-gray-500">
      Article not found
    </p>
  </div>
</template>

<script setup lang="ts">
import type { Article } from '~/composables/useArticles'

const route = useRoute()
const rawSlug = route.params.slug
const slug = (Array.isArray(rawSlug) ? rawSlug[0] : rawSlug) ?? ''

const { getArticle } = useArticles()

// Load article — throw 404 for unknown slugs instead of rendering a stub
const { data: articleData } = await useAsyncData(`article-${slug}`, () => getArticle(slug))
if (articleData.value === null) {
  throw createError({ statusCode: 404, statusMessage: 'Page Not Found', fatal: true })
}
const article = ref<Article | null>(articleData.value)

// Count unique page views (client-side only, no UI output)
const { registerView } = useViews(slug)

onMounted(() => {
  void registerView()
})

// The component is reused when navigating between projects — count the new slug
watch(
  () => route.params.slug,
  (newSlug) => {
    const next = (Array.isArray(newSlug) ? newSlug[0] : newSlug) ?? ''
    void registerView(next)
  }
)

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// SEO — canonical, og/twitter and Article JSON-LD
const { setPageSeo, absoluteUrl } = useSeo()

const articleTitle = article.value?.title ?? 'Article'
const articleDescription = article.value?.description ?? ''
const articleDate = article.value?.date ?? ''
const articleCategory = article.value?.category ?? ''
// preview.webp is the reliable share image — media items are often YouTube URLs
const ogImage = `/content/${slug}/preview.webp`
const articleUrl = absoluteUrl(`/project/${slug}`)

setPageSeo({
  title: articleTitle,
  description: articleDescription,
  path: `/project/${slug}`,
  type: 'article',
  image: ogImage,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: articleTitle,
    description: articleDescription,
    datePublished: articleDate,
    author: { '@type': 'Organization', name: 'Games & Apps for AYN Thor' },
    image: absoluteUrl(ogImage),
    articleSection: articleCategory,
    mainEntityOfPage: articleUrl,
    url: articleUrl
  }
})
</script>