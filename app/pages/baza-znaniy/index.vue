<template>
    <div class="kb-page">
        <div class="kb-page__inner">
            <nav class="kb-breadcrumbs" aria-label="Хлебные крошки">
                <NuxtLink to="/" class="kb-breadcrumbs__link">Главная</NuxtLink>
                <span class="kb-breadcrumbs__sep">/</span>
                <span class="kb-breadcrumbs__current">База знаний</span>
            </nav>

            <header class="kb-hero">
                <span class="kb-hero__eyebrow">Словарь терминов</span>
                <h1 class="kb-hero__title">{{ index.title }}</h1>
                <p class="kb-hero__lead">{{ index.lead }}</p>
            </header>

            <div class="kb-grid">
                <NuxtLink
                    v-for="(term, position) in terms"
                    :key="term.slug"
                    :to="`/baza-znaniy/${term.slug}`"
                    class="kb-card"
                >
                    <span class="kb-card__index">{{ String(position + 1).padStart(2, '0') }}</span>
                    <span class="kb-card__label">{{ term.label }}</span>
                    <h2 class="kb-card__title">{{ term.title }}</h2>
                    <p class="kb-card__excerpt">{{ term.excerpt }}</p>
                    <span class="kb-card__more">Читать термин</span>
                </NuxtLink>
            </div>

            <section class="kb-faq">
                <h2 class="kb-faq__title">Частые вопросы</h2>
                <div class="kb-faq__list">
                    <article
                        v-for="(item, indexFaq) in index.faq"
                        :key="item.question"
                        class="kb-faq__item"
                        :class="{ 'kb-faq__item--open': openFaq === indexFaq }"
                    >
                        <button
                            type="button"
                            class="kb-faq__question"
                            :aria-expanded="openFaq === indexFaq"
                            @click="toggleFaq(indexFaq)"
                        >
                            <span>{{ item.question }}</span>
                            <span class="kb-faq__toggle">+</span>
                        </button>
                        <Vue3SlideUpDown
                            :model-value="openFaq === indexFaq"
                            :duration="280"
                            timing-function="cubic-bezier(0.4, 0, 0.2, 1)"
                            eager
                        >
                            <p class="kb-faq__answer">{{ item.answer }}</p>
                        </Vue3SlideUpDown>
                    </article>
                </div>
            </section>

            <section class="kb-seo">
                <h2 class="kb-seo__title">{{ index.seoBlock.title }}</h2>
                <div class="kb-seo__content">
                    <p v-for="paragraph in index.seoBlock.paragraphs" :key="paragraph">{{ paragraph }}</p>
                </div>
            </section>
        </div>
    </div>
</template>

<script setup>
import { Vue3SlideUpDown } from 'vue3-slide-up-down'

const { index, terms } = useKnowledgeBase()
const openFaq = ref(null)
const seo = index.seo
const ogImage = 'https://darknovavpn.com/dark-nova-green-eyes.png'

function toggleFaq(indexFaq) {
    openFaq.value = openFaq.value === indexFaq ? null : indexFaq
}

useHead({
    title: seo.title,
    htmlAttrs: { lang: 'ru' },
    meta: [
        { name: 'description', content: seo.description },
        { name: 'keywords', content: seo.keywords },
        { name: 'robots', content: seo.robots },
        { property: 'og:title', content: seo.ogTitle },
        { property: 'og:description', content: seo.ogDescription },
        { property: 'og:type', content: seo.ogType },
        { property: 'og:url', content: seo.ogUrl },
        { property: 'og:image', content: ogImage },
        { name: 'twitter:card', content: seo.twitterCard },
        { name: 'twitter:title', content: seo.twitterTitle },
        { name: 'twitter:description', content: seo.twitterDescription },
        { name: 'twitter:image', content: ogImage },
    ],
    link: [
        { rel: 'canonical', href: seo.canonical },
    ],
    script: [
        {
            type: 'application/ld+json',
            children: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: index.faq.map((item) => ({
                    '@type': 'Question',
                    name: item.question,
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: item.answer,
                    },
                })),
            }),
        },
    ],
})
</script>
