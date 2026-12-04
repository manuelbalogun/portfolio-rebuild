type Item = { id: string; work: boolean; fields: Record<string, any> }
const entries = Object.values(import.meta.glob<Item>('../data/cms/*.json', { eager: true, import: 'default' }))
const ordered = ['blish-pay','fanndrop-wallet','fanndrop-create','better','upace']
const localAssets = new Set(Object.keys(import.meta.glob('../../public/media/*')).map(path => path.split('/').pop()))
const responsiveAssets = new Set(Object.keys(import.meta.glob('../../public/media/responsive/*')).map(path => path.split('/').pop()))
export const work = entries.filter(x => x.work).sort((a,b) => ordered.indexOf(a.fields.Slug) - ordered.indexOf(b.fields.Slug))
export const writing = entries.filter(x => !x.work).sort((a,b) => String(b.fields.Date).localeCompare(String(a.fields.Date)))
export function asset(value: any): string | undefined {
    const src = typeof value === 'string' ? value : value?.src ?? value?.url
    if (!src) return
    const ref = /^data:framer\/asset-reference,([\w.-]+)/.exec(src)
    const hosted = /^https?:\/\/framerusercontent\.com\/(?:images|assets)\/([\w.-]+)/.exec(src)
    const id = ref?.[1] ?? hosted?.[1]
    if (id) {
        if (!localAssets.has(id)) throw new Error('Missing repository media: ' + id)
        return '/media/' + id
    }
    if (src.startsWith('/') || /^https?:\/\//.test(src)) return src
}
export function assetDimensions(value: any) {
    const src = typeof value === 'string' ? value : value?.src ?? value?.url
    const query = src?.split('?')[1]
    const params = new URLSearchParams(query)
    return {
        width: Number(params.get('width')) || undefined,
        height: Number(params.get('height')) || undefined,
    }
}
// Serve checked-in originals and responsive copies without a Framer runtime dependency.
export const fullImageSizes = '(min-width: 1200px) 928px, (min-width: 810px) 730px, 90vw'
export const recentImageSizes = '(min-width: 1200px) 452px, (min-width: 810px) 353px, 90vw'
const imageWidths = (width: number) => [...[512, 1024, 2048].filter(candidate => candidate < width), width]
export function imageSources(value: any, sizes = fullImageSizes) {
    const src = asset(value)
    if (!src) return {}
    if (!src.startsWith('/media/') || !/\.(png|jpe?g|webp|avif)$/i.test(src)) return { src }
    const { width, height } = assetDimensions(value)
    if (!width || !height) return { src }
    const id = src.split('/').pop()!
    const widths = imageWidths(width)
    const colorWidths = widths.filter(candidate => responsiveAssets.has(id + '.' + candidate + '.webp'))
    if (colorWidths.length) {
        const colorPath = (candidate: number) => '/media/responsive/' + id + '.' + candidate + '.webp'
        return {
            src: colorPath(colorWidths[colorWidths.length - 1]),
            srcset: colorWidths.map(candidate => colorPath(candidate) + ' ' + candidate + 'w').join(', '),
            sizes,
        }
    }
    const extension = id.split('.').pop()
    const srcset = widths.map(candidate => {
        if (candidate === width) return src + ' ' + width + 'w'
        const file = id + '.' + candidate + '.' + extension
        if (!responsiveAssets.has(file)) throw new Error('Missing repository responsive image: ' + file)
        return '/media/responsive/' + file + ' ' + candidate + 'w'
    }).join(', ')
    return { src, srcset, sizes }
}
export function colorImageSources(value: unknown, sizes = fullImageSizes) {
    const src = asset(value)
    const { width, height } = assetDimensions(value)
    if (!src?.startsWith('/media/') || !width || !height) return
    const id = src.split('/').pop()
    const prefix = id + '.' + width
    if (!responsiveAssets.has(prefix + '.avif')) return

    const widths = imageWidths(width)
    const srcset = (format: 'avif' | 'webp') => widths.map(candidate => {
        const file = id + '.' + candidate + '.' + format
        if (!responsiveAssets.has(file)) throw new Error('Missing repository color image: ' + file)
        return '/media/responsive/' + file + ' ' + candidate + 'w'
    }).join(', ')
    return {
        src: '/media/responsive/' + prefix + '.webp',
        avif: srcset('avif'),
        webp: srcset('webp'),
        sizes,
    }
}
const escape = (text: unknown) => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
const blockTags = new Set(['p','h1','h2','h3','h4','h5','h6','ul','ol','li','blockquote','pre'])
export function rich(value: any, linkPreset?: string): string {
    if (typeof value === 'string') return escape(value)
    if (Array.isArray(value)) return value.map(item => rich(item, linkPreset)).join('')
    if (!value) return ''
    let inner = rich(value.type === 'TextRun' ? value.text : value.children ?? value.text ?? '', linkPreset)
    if (value.type === 'TextLineBreak') return '<br>'
    if (value.type === 'TextRun') {
        if (value.bold) inner = '<strong>' + inner + '</strong>'
        if (value.italic) inner = '<em>' + inner + '</em>'
        if (value.inlineCode) inner = '<code>' + inner + '</code>'
        const href = value.link?.href
        if (typeof href === 'string' && /^(https?:|mailto:|\/|#)/i.test(href)) {
            const target = value.link.openInNewTab ? ' target="_blank" rel="noopener noreferrer"' : ''
            inner = '<a' + (linkPreset ? ' data-framer-link="' + escape(linkPreset) + '"' : '') + ' href="' + escape(href) + '"' + target + '>' + inner + '</a>'
        }
        return inner
    }
    const tag = value.tag ?? ({ TextBlockquote: 'blockquote', TextListItem: 'li', TextBulletList: 'ul', TextNumberedList: 'ol' } as Record<string,string>)[value.type]
    if (!blockTags.has(tag)) return inner
    let attributes = ''
    if (tag === 'ol') {
        if (Number.isSafeInteger(value.start)) attributes += ' start="' + value.start + '"'
        if (value.listType === 'a') attributes += ' type="a"'
    }
    return '<' + tag + attributes + '>' + inner + '</' + tag + '>'
}

