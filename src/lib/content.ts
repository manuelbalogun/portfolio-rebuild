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
const escape = (text: unknown) => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
const blockTags = new Set(['p','h1','h2','h3','h4','h5','h6','ul','ol','li','blockquote','pre'])
export function rich(value: any): string {
    if (typeof value === 'string') return escape(value)
    if (Array.isArray(value)) return value.map(rich).join('')
    if (!value) return ''
    let inner = rich(value.type === 'TextRun' ? value.text : value.children ?? value.text ?? '')
    if (value.type === 'TextLineBreak') return '<br>'
    if (value.type === 'TextRun') {
        if (value.bold) inner = '<strong>' + inner + '</strong>'
        if (value.italic) inner = '<em>' + inner + '</em>'
        if (value.inlineCode) inner = '<code>' + inner + '</code>'
        const href = value.link?.href
        if (typeof href === 'string' && /^(https?:|mailto:|\/|#)/i.test(href)) {
            const target = value.link.openInNewTab ? ' target="_blank" rel="noopener noreferrer"' : ''
            inner = '<a href="' + escape(href) + '"' + target + '>' + inner + '</a>'
        }
        return inner
    }
    const tag = value.tag ?? ({ TextBlockquote: 'blockquote', TextListItem: 'li', TextBulletList: 'ul', TextNumberedList: 'ol' } as Record<string,string>)[value.type]
    return blockTags.has(tag) ? '<' + tag + '>' + inner + '</' + tag + '>' : inner
}
