import { articles, categoryName, normalize, products, services } from './data'

export const searchScopes = { service: 'Dịch vụ', product: 'Sản phẩm', article: 'Kiến thức' }
export const petSearchLabels = { dog: 'Chó', cat: 'Mèo' }

const forDogs = new Set([
  'exam', 'vaccination', 'grooming', 'trim', 'spa-q1', 'exam-q3', 'stay-q7',
  'bowl', 'brush', 'bed', 'harness', 'shampoo', 'plush-toy', 'carrier', 'brushing',
])
const forCats = new Set([
  'exam', 'vaccination', 'stay', 'kitten', 'exam-q3', 'spa-tanbinh',
  'food', 'bowl', 'brush', 'bed', 'scratcher', 'shampoo', 'carrier', 'home',
])
const petItems = { dog: forDogs, cat: forCats }

export const searchItems = [
  ...services.map(item => ({ ...item, scope: 'service', kind: categoryName(item.type) })),
  ...products.map(item => ({ ...item, scope: 'product', kind: item.category })),
  ...articles.map(item => ({ ...item, scope: 'article', kind: item.category })),
]

export function searchCatalog(query, pet = '') {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean)
  return searchItems.filter(item => {
    if (petItems[pet] && !petItems[pet].has(item.id)) return false
    const text = normalize([item.name, item.kind, item.area, item.provider, item.description].join(' '))
    return terms.every(term => text.includes(term))
  })
}
