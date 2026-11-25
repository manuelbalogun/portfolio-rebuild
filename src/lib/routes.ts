import pages from '../data/pages.json'
import { work, writing } from './content'

export function portfolioRoutes() {
  return [
    ...pages
      .filter(page => !page.draft && !page.path.includes(':'))
      .map(page => ({ path: page.path, props: { page } })),
    ...work.map(item => ({ path: '/work/' + item.fields.Slug, props: { item } })),
    ...writing.map(item => ({ path: '/writing/' + item.fields.Slug, props: { item } })),
  ]
}
