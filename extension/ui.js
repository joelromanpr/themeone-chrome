import { currentTheme, defaults } from './themes.js'

const paths = {
  gallery: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  settings: '<path d="m9.5 3 .5-1h4l.7 2.4 2.4 1.4 2.4-.6 2 3.5-1.8 1.8v3l1.8 1.8-2 3.5-2.4-.6-2.4 1.4L14 22h-4l-.7-2.4-2.4-1.4-2.4.6-2-3.5 1.8-1.8v-3L2.5 8.7l2-3.5 2.4.6 2.4-1.4z"/><circle cx="12" cy="12" r="3.4"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.25"/><path d="m16 16 5 5"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  prev: '<path d="m15.5 5-7 7 7 7"/>',
  next: '<path d="m8.5 5 7 7-7 7"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="3.3"/>',
  play: '<path d="m6 4 13 8-13 8Z" fill="currentColor"/>',
  shuffle: '<path d="M3 6h2c5.5 0 8.5 12 14 12h2m-4-4 4 4-4 4M3 18h2c2.3 0 3.6-1.8 4.8-3.4m4.4-5.2C15.5 7.6 17 6 19 6h2m-4-4 4 4-4 4"/>',
  expand: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  shrink: '<path d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',
  heart: '<path d="M12 21 3.8 12.7C-1.4 7.4 6 0 11.3 5.3l.7.7.7-.7C18 0 25.4 7.4 20.2 12.7Z"/>',
  check: '<path d="m5 12 4.5 4.5L19 7" stroke-width="2.5"/>',
  more: '<path d="M5 12h.1m6.9 0h.1m6.9 0h.1" stroke-width="3.4"/>',
  tune: '<path d="M3 7h4m5 0h9M3 17h10m5 0h3"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  rain: '<path d="M4 6v6m4-9v16m4-12v14m4-18v12m4-8v4" stroke-width="2.3"/>',
}

export const $ = selector => document.querySelector(selector)
export function icon(name) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">' + paths[name] + '</svg>'
}

export function labelButton(button, name, title) {
  button.innerHTML = icon(name)
  button.title = title
  button.setAttribute('aria-label', title)
}

export function button(name, title, onClick) {
  const el = document.createElement('button')
  el.type = 'button'
  el.className = 'round'
  labelButton(el, name, title)
  el.onclick = onClick
  return el
}

// New Tab and the toolbar popup share only local preferences.
export const prefs = { ...defaults, ...await chrome.storage.local.get(Object.keys(defaults)) }
export const save = changes => chrome.storage.local.set(changes)
export const active = () => currentTheme(prefs.theme)
export const look = () => prefs.appearance[active().id] ?? {}
export const accent = () => look().accent ?? active().accent
export function randomTheme(themes) {
  const other = themes.filter(theme => theme.id !== prefs.theme)
  if (other.length) save({ theme: other[Math.floor(Math.random() * other.length)].id })
}

// The toolbar icon and New Tab favicon use the same artwork and palette.
function updateIcons(color, base) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const imageData = {}
  for (const size of [16, 24, 32, 48]) {
    canvas.width = canvas.height = size
    ctx.scale(size / 64, size / 64)
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.roundRect(0, 0, 64, 64, 13)
    ctx.fill()
    ctx.fillStyle = base
    ctx.fill(new Path2D('M12 8h48l-8 16H4zm8 20h16L22 56H6z'))
    ctx.globalAlpha = .78
    ctx.fill(new Path2D('M41 28h13L40 56H27z'))
    imageData[size] = ctx.getImageData(0, 0, size, size)
  }
  chrome.action.setIcon({ imageData })
  chrome.action.setTitle({ title: 'ThemeOne · ' + active().name + ' — Change theme' })
  const favicon = $('link[rel=icon]')
  if (favicon) favicon.href = canvas.toDataURL()
}

function setPalette() {
  const root = document.documentElement
  root.classList.toggle('contrast', prefs.contrast)
  const color = accent()
  // A custom accent also tints the dark surfaces, including Matrix Signal's Ice and Amber modes.
  const base = color === active().accent ? active().base : '#121216'
  if (root.dataset.theme === active().id && root.style.getPropertyValue('--accent') === color) return
  root.dataset.theme = active().id
  root.style.setProperty('--accent', color)
  root.style.setProperty('--base', base)
  updateIcons(color, base)
}

setPalette()
chrome.storage.local.onChanged.addListener(changes => {
  for (const [key, value] of Object.entries(changes)) prefs[key] = value.newValue ?? defaults[key]
  setPalette()
  document.dispatchEvent(new CustomEvent('preferences', { detail: changes }))
})
