import { destinations } from './places.js'

// A single catalog drives New Tab, the popup and the native Chrome palettes.
export const categories = [
  'Artist Series', 'Animals', 'Art & Design', 'Cars', 'Colors', 'Dark & Black',
  'Entertainment', 'Games & Anime', 'Minimalist', 'Nature & Landscapes', 'Space', 'Other',
]

function theme(id, name, category, accent, base, dim, format = 'webp') {
  return { id, name, category: categories[category], accent, base, dim, art: 'art/' + id + '.' + format }
}

export const originals = [
  theme('signal', 'Matrix Signal', 5, '#69ffae', '#061711', 8),
  theme('alpine', 'Alpenglow', 9, '#ffc899', '#132733', 28),
  theme('orbit', 'Blue Orbit', 10, '#83c8ff', '#07132a', 12),
  theme('sakura', 'Sakura Express', 7, '#ffbdd8', '#2f243b', 31),
  theme('koi', 'Jade Pond', 1, '#8df3cc', '#0b2928', 19),
  theme('corsa', 'Corsa Rossa', 3, '#ff928c', '#25161a', 15),
  theme('prism', 'Liquid Silk', 2, '#deafff', '#24133d', 18, 'svg'),
  theme('woodblock', 'Indigo Tide', 0, '#ffb488', '#152840', 29),
  theme('harbor', 'Pixel Harbor', 7, '#ffc5a2', '#281a46', 23),
  theme('mist', 'Cloud Forest', 9, '#b2efc2', '#102321', 25),
  theme('eclipse', 'Total Eclipse', 5, '#ffcf8c', '#14110e', 4, 'svg'),
  theme('persimmon', 'Persimmon', 4, '#ffcc9d', '#3b1526', 19, 'svg'),
  theme('chrome', 'Liquid Metal', 2, '#92a9ff', '#110f26', 9),
  theme('salt', 'Salt Mirror', 8, '#afe8ff', '#1b2d3e', 29),
  theme('premiere', 'Premiere', 6, '#ffda99', '#2d0e19', 15),
  theme('lynx', 'Snow Lynx', 1, '#ffda92', '#1c272d', 32),
  theme('bauhaus', 'Form Study', 0, '#ffcd67', '#221e19', 30, 'svg'),
  theme('dune', 'Black Sand', 5, '#e0e3ea', '#101115', 3),
  theme('jade', 'Matcha Mist', 4, '#d6ff86', '#102c23', 23, 'svg'),
  theme('rally', 'Canyon Run', 3, '#ffba82', '#311c27', 31),
  theme('nebula', 'Star Nursery', 10, '#ffb5f2', '#221332', 18),
  theme('stone', 'Soft Stone', 8, '#fee0b9', '#302924', 30, 'svg'),
  theme('library', 'Reading Room', 11, '#ffcf87', '#281b11', 12),
  theme('vinyl', 'Side B', 6, '#ffa885', '#2b101f', 14, 'svg'),
  theme('grid', 'Blueprint', 11, '#96f1ff', '#061a48', 10, 'svg'),
]

export const themes = [...originals, ...destinations]

const fold = text => text.normalize('NFD').replace(/\p{Mark}/gu, '').toLowerCase()
export function matchesPlace(theme, query) {
  const term = fold(query.trim())
  return !term || theme.id.split('-').at(-1) === term ||
    fold(theme.name + ' ' + theme.landmark).includes(term)
}

export const currentTheme = id => themes.find(theme => theme.id === id) ?? themes[0]

export function nextTheme(id, step) {
  const current = currentTheme(id)
  const collection = current.landmark ? destinations : originals
  const index = collection.indexOf(current)
  return collection[(index + step + collection.length) % collection.length]
}

export const defaults = {
  theme: 'signal', favorites: [], appearance: {}, motion: true, density: 42,
  clock: true, format: 'auto', shortcuts: true, search: true, contrast: false,
  links: [
    { name: 'Gmail', url: 'https://mail.google.com/' },
    { name: 'YouTube', url: 'https://www.youtube.com/' },
    { name: 'GitHub', url: 'https://github.com/' },
    { name: 'Drive', url: 'https://drive.google.com/' },
  ],
}

export function shortcutUrl(value) {
  const text = value.trim()
  if (!text || /[\s\\]/.test(text) || text.startsWith('/')) return null
  const web = /^https?:\/\//i.test(text)
  if (!web && /^[a-z][\w+.-]*:(?!\d+(?:[/?#]|$))/i.test(text)) return null
  try {
    const url = new URL(web ? text : 'https://' + text)
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return null
    return url.href
  } catch {
    return null
  }
}

// Never submit a rejected address (including embedded credentials) as a search.
export function destination(value) {
  const text = value.trim()
  if (!text || text.startsWith('//')) return null
  const address = /^(?:[a-z][\w+.-]*:\/\/|https?:|[^\s/:]+:[^\s/]*@)/i.test(text) ||
    (/^(?:localhost|\[[\da-f:]+\]|[\w-]+(?:\.[\w-]+)+)(?::\d+)?(?:[/?#]|$)/i.test(text) && !/\s/.test(text))
  if (!address) return { text }
  const url = shortcutUrl(text)
  return url ? { url } : null
}
