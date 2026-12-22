import knowledgeBase from '../../../app/data/knowledge-base.json'

export default defineSitemapEventHandler(() => {
    const terms = Array.isArray(knowledgeBase.terms) ? knowledgeBase.terms : []

    return [
        {
            loc: '/baza-znaniy',
            changefreq: 'weekly',
            priority: 0.8,
        },
        ...terms.map((term) => ({
            loc: `/baza-znaniy/${term.slug}`,
            changefreq: 'weekly',
            priority: 0.7,
        })),
    ]
})
