export default defineSitemapEventHandler(() => {
    return [
        {
            loc: '/cities/moscow',
            changefreq: 'weekly',
            priority: 0.8,
        },
        {
            loc: '/cities/saint-petersburg',
            changefreq: 'weekly',
            priority: 0.8,
        },
    ]
})
