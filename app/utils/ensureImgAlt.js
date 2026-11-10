function stripOwnOrigin(attrs) {
    return attrs.replace(
        /(\b(?:src|srcset)\s*=\s*)(["'])([\s\S]*?)\2/gi,
        (_, prefix, quote, value) => {
            const next = value.replace(
                /https?:\/\/(?:www\.)?(?:dark-nova-vpn\.space|darknovavpn\.com)(?=\/)/gi,
                '',
            )
            return `${prefix}${quote}${next}${quote}`
        },
    )
}

/**
 * Adds alt to <img> tags that are missing it or have empty alt.
 * Own absolute image URLs become root-relative.
 */
export function ensureImgAlt(html, fallbackAlt = 'Иллюстрация') {
    if (!html || typeof html !== 'string') return html || ''

    const altText = String(fallbackAlt || 'Иллюстрация')
        .trim()
        .replace(/"/g, '&quot;') || 'Иллюстрация'

    return html.replace(/<img\b([^>]*)>/gi, (_, rawAttrs) => {
        const attrs = stripOwnOrigin(rawAttrs)
        const altMatch = attrs.match(/\balt\s*=\s*(["'])(.*?)\1/i)
        if (altMatch && altMatch[2].trim() !== '') {
            return `<img${attrs}>`
        }

        let nextAttrs = attrs
        if (altMatch) {
            nextAttrs = nextAttrs.replace(/\balt\s*=\s*(["']).*?\1/i, `alt="${altText}"`)
        } else {
            nextAttrs = `${nextAttrs} alt="${altText}"`
        }

        return `<img${nextAttrs}>`
    })
}

const ZOOM_BUTTON = '<button type="button" class="text-content__zoom" aria-label="Открыть изображение"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M8 4H4v4M16 4h4v4M16 20h4v-4M8 20H4v-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'

/**
 * Wraps content images so each one can open in a fullscreen viewer.
 */
export function wrapContentImages(html) {
    if (!html || typeof html !== 'string') return html || ''

    const withFigures = html.replace(/<img\b[^>]*>/gi, (img, offset, source) => {
        const before = source.slice(0, offset)
        const figureAt = before.lastIndexOf('text-content__figure')
        const divCloseAt = before.lastIndexOf('</div>')
        if (figureAt !== -1 && figureAt > divCloseAt) return img
        return `<div class="text-content__figure">${img}${ZOOM_BUTTON}</div>`
    })

    return withFigures.replace(
        /<p\b[^>]*>\s*(<div class="text-content__figure">[\s\S]*?<\/div>)\s*<\/p>/gi,
        '$1',
    )
}
