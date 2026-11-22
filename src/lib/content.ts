type Item = { id: string; work: boolean; fields: Record<string, any> }
const entries = Object.values(import.meta.glob<Item>('../data/cms/*.json', { eager: true, import: 'default' }))
const ordered = ['better','fanndrop-wallet','blish-pay','fanndrop-create','upace']
const localAssets = new Set(Object.keys(import.meta.glob('../../public/media/*')).map(path => path.split('/').pop()))
export const work = entries.filter(x => x.work).sort((a,b) => ordered.indexOf(a.fields.Slug) - ordered.indexOf(b.fields.Slug))
export const writing = entries.filter(x => !x.work).sort((a,b) => String(b.fields.Date).localeCompare(String(a.fields.Date)))
export function asset(value: any): string | undefined {
    const src = typeof value === 'string' ? value : value?.src ?? value?.url
    if (!src) return
    const ref = /^data:framer\/asset-reference,([\w.-]+)/.exec(src)
    if (ref) {
        if (localAssets.has(ref[1])) return '/media/' + ref[1]
        return 'https://framerusercontent.com/' + (/\.(mp4|webm|mov|pdf)$/i.test(ref[1]) ? 'assets/' : 'images/') + ref[1]
    }
    if (/^https?:\/\//.test(src)) return src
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
// Match Framer's responsive CDN delivery rather than scaling full palette PNGs
// entirely in the browser. Keep asset() unchanged for video, masks and metadata.
export const fullImageSizes = '(min-width: 1200px) 928px, (min-width: 810px) 730px, 90vw'
export const recentImageSizes = '(min-width: 1200px) 452px, (min-width: 810px) 353px, 90vw'
export function imageSources(value: any, sizes = fullImageSizes) {
    const src = asset(value)
    if (!src) return {}
    const original = typeof value === 'string' ? value : value?.src ?? value?.url
    const ref = /^data:framer\/asset-reference,([\w.-]+)/.exec(original)
    const remote = ref
        ? 'https://framerusercontent.com/images/' + ref[1]
        : src.startsWith('https://framerusercontent.com/images/') ? src : undefined
    if (!remote || !/\.(png|jpe?g|webp|avif)(?:\?|$)/i.test(remote)) return { src }
    const { width, height } = assetDimensions(value)
    if (!width || !height) return { src }
    const url = new URL(remote)
    url.searchParams.delete('scale-down-to')
    url.searchParams.set('width', String(width))
    url.searchParams.set('height', String(height))
    const widths = [...[512, 1024, 2048].filter(candidate => candidate < width), width]
    const srcset = widths.map(candidate => {
        const variant = new URL(url)
        if (candidate < width) {
            variant.searchParams.delete('width')
            variant.searchParams.delete('height')
            variant.searchParams.set('scale-down-to', String(candidate))
            variant.searchParams.set('width', String(width))
            variant.searchParams.set('height', String(height))
        }
        return variant.href + ' ' + candidate + 'w'
    }).join(', ')
    return { src: url.href, srcset, sizes }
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
    return blockTags.has(tag) ? '<' + tag + '>' + inner + '</' + tag + '>' : inner
}
