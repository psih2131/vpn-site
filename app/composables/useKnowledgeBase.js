import knowledgeBase from '~/data/knowledge-base.json'

export function useKnowledgeBase() {
    const index = knowledgeBase.index
    const terms = knowledgeBase.terms || []

    function getTerm(slug) {
        return terms.find((item) => item.slug === slug) || null
    }

    function getRelated(term) {
        const slugs = Array.isArray(term?.related) ? term.related : []
        return slugs.map((slug) => getTerm(slug)).filter(Boolean)
    }

    return {
        index,
        terms,
        getTerm,
        getRelated,
    }
}
