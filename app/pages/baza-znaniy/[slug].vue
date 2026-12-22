<template>
    <div class="kb-term-page">
        <div v-if="term" class="kb-term-page__inner">
            <nav class="kb-breadcrumbs" aria-label="Хлебные крошки">
                <NuxtLink to="/" class="kb-breadcrumbs__link">Главная</NuxtLink>
                <span class="kb-breadcrumbs__sep">/</span>
                <NuxtLink to="/baza-znaniy" class="kb-breadcrumbs__link">База знаний</NuxtLink>
                <span class="kb-breadcrumbs__sep">/</span>
                <span class="kb-breadcrumbs__current">{{ term.title }}</span>
            </nav>

            <div class="kb-term">
                <article class="kb-term__main">
                    <span class="kb-term__label">{{ term.label }}</span>
                    <h1 class="kb-term__title">{{ term.title }}</h1>
                    <p class="kb-term__lead">{{ term.lead }}</p>

                    <aside class="kb-term__short">
                        <h2 class="kb-term__short-title">Коротко</h2>
                        <p>{{ term.short }}</p>
                    </aside>

                    <section
                        v-for="section in term.sections"
                        :key="section.heading"
                        class="kb-term__section"
                    >
                        <h2 class="kb-term__heading">{{ section.heading }}</h2>
                        <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
                    </section>

                    <section class="kb-faq">
                        <h2 class="kb-faq__title">Частые вопросы</h2>
                        <div class="kb-faq__list">
                            <article
                                v-for="(item, indexFaq) in term.faq"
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
                </article>

                <aside class="kb-term__aside">
                    <div class="kb-related">
                        <h2 class="kb-related__title">Рядом по теме</h2>
                        <NuxtLink
                            v-for="item in related"
                            :key="item.slug"
                            :to="`/baza-znaniy/${item.slug}`"
                            class="kb-related__link"
                        >
                            <span class="kb-related__label">{{ item.label }}</span>
                            <span class="kb-related__name">{{ item.title }}</span>
                        </NuxtLink>
                    </div>
                    <NuxtLink to="/baza-znaniy" class="kb-related__back">Все термины</NuxtLink>
                </aside>
            </div>
        </div>

        <div v-else class="kb-term-page__inner">
            <nav class="kb-breadcrumbs" aria-label="Хлебные крошки">
                <NuxtLink to="/" class="kb-breadcrumbs__link">Главная</NuxtLink>
                <span class="kb-breadcrumbs__sep">/</span>
                <NuxtLink to="/baza-znaniy" class="kb-breadcrumbs__link">База знаний</NuxtLink>
            </nav>
            <h1 class="kb-term__title">Термин не найден</h1>
            <p class="kb-term__lead">Проверьте ссылку или вернитесь к списку терминов.</p>
            <NuxtLink to="/baza-znaniy" class="kb-related__back">Открыть базу знаний</NuxtLink>
        </div>
    </div>
</template>

<script setup>
import { Vue3SlideUpDown } from 'vue3-slide-up-down'

const route = useRoute()
const { getTerm, getRelated } = useKnowledgeBase()
const term = computed(() => getTerm(String(route.params.slug || '')))
const related = computed(() => getRelated(term.value))
const openFaq = ref(0)
const ogImage = 'https://darknovavpn.com/dark-nova-green-eyes.png'

if (!term.value) {
    setResponseStatus(404)
}

function toggleFaq(indexFaq) {
    openFaq.value = openFaq.value === indexFaq ? null : indexFaq
}

watch(() => route.params.slug, () => {
    openFaq.value = 0
})

useHead(() => {
    if (!term.value) {
        return {
            title: 'Термин не найден',
            meta: [
                { name: 'robots', content: 'noindex, follow' },
            ],
        }
    }

    const seo = term.value.seo
    return {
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
                    '@graph': [
                        {
                            '@type': 'DefinedTerm',
                            name: term.value.title,
                            description: term.value.excerpt,
                            url: seo.canonical,
                        },
                        {
                            '@type': 'FAQPage',
                            mainEntity: term.value.faq.map((item) => ({
                                '@type': 'Question',
                                name: item.question,
                                acceptedAnswer: {
                                    '@type': 'Answer',
                                    text: item.answer,
                                },
                            })),
                        },
                    ],
                }),
            },
        ],
    }
})
</script>
