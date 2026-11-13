import { readFileSync, writeFileSync } from 'node:fs'

const source = new URL('../framer-source/design-system.json', import.meta.url)
const destination = new URL('../src/framer.generated.css', import.meta.url)
const system = JSON.parse(readFileSync(source, 'utf8'))
const clean = value => String(value).replace(/\s*\/\*.*?\*\//g, '').trim()
const length = value => typeof value === 'number' ? value + 'px' : value
const css = (selector, properties) => {
  const declarations = Object.entries(properties)
    .filter(([, value]) => value != null && value !== '')
    .map(([name, value]) => `  ${name}: ${clean(value)};`)
  return declarations.length ? `${selector} {\n${declarations.join('\n')}\n}` : ''
}
const tokens = mode => Object.fromEntries(system.ColorStyleTokenNode.map(token => [
  '--token-' + token.id, token[mode] ?? token.light ?? token.dark,
]))
const responsive = style => ({
  '--framer-size': length(style.fontSize),
  'letter-spacing': style.letterSpacing,
  'line-height': style.lineHeight,
  '--framer-paragraph-spacing': length(style.paragraphSpacing),
})
const linkStyle = state => ({
  color: state?.textColor,
  'background-color': state?.textBackgroundColor,
  'text-decoration': state?.textDecoration,
})
const rules = [
  '/* Generated from framer-source/design-system.json. */',
  css(':root, :root[data-theme="light"]', tokens('light')),
  css(':root[data-theme="dark"]', tokens('dark')),
]

for (const style of system.TextStylePresetNode) {
  const selector = `[data-framer-text="${style.id}"]`
  const features = Object.entries(style.openTypeFontFeatures ?? {})
    .map(([tag, value]) => `"${tag}" ${value === 'on' ? 1 : 0}`)
  rules.push(css(selector, {
    ...responsive(style),
    'font-size': 'var(--framer-size)',
    'font-family': style.fontName && `"${style.fontName}", sans-serif`,
    'font-weight': style.fontWeight,
    'font-style': style.fontStyle,
    'font-feature-settings': features.length ? features.join(', ') : undefined,
    'text-align': style.textAlignment,
    'text-transform': style.textTransform,
    'text-decoration': style.textDecoration,
    color: style.textColor,
  }))
  const breakpoints = Object.values(style.breakpoint ?? {}).sort((a,b) => parseFloat(a.minWidth) - parseFloat(b.minWidth))
  for (const breakpoint of breakpoints) {
    const rule = css(selector, responsive(breakpoint))
    if (rule) rules.push(`@media (min-width: ${breakpoint.minWidth}) {\n${rule}\n}`)
  }
}

for (const {id, link} of system.LinkStylePresetNode) {
  const selector = `[data-framer-link="${id}"]`
  const transition = link.transition
  rules.push(css(selector, {
    ...linkStyle(link),
    transition: transition?.duration && `color ${transition.duration} ${Array.isArray(transition.ease) ? 'cubic-bezier(' + transition.ease.join(',') + ')' : 'ease'} ${transition.delay ?? '0s'}`,
  }))
  for (const [state, suffix] of [['current','[aria-current="page"]'],['hover',':is(:hover,:focus-visible)'],['active',':active']]) {
    if (link[state]) rules.push(css(selector + suffix, linkStyle(link[state])))
  }
}

writeFileSync(destination, rules.filter(Boolean).join('\n\n') + '\n')
