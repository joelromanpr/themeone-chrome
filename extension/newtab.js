import { destinations } from './places.js'
import { originals, nextTheme, destination } from './themes.js'
import { $, labelButton, prefs, save, active, look, accent, icon, randomTheme } from './ui.js'
import { renderLinks } from './links.js'
import { openPicker } from './picker.js'
import { rain } from './rain.js'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const updateRain = rain($('#rain'))
const pause = $('#pause')
const query = $('#query')
const fullscreen = $('#fullscreen')
const current = $('#current')
const cityGrade = {
  '#88e5ff': 'hue-rotate(75deg)',
  '#ffd188': 'hue-rotate(-72deg)',
  '#d4b7ff': 'hue-rotate(152deg)',
  '#ffffff': 'grayscale(1)',
}
let clockTimer

function tick() {
  clearTimeout(clockTimer)
  if (!prefs.clock || document.hidden) return
  const now = new Date()
  const options = { hour: 'numeric', minute: '2-digit' }
  if (prefs.format !== 'auto') options.hourCycle = prefs.format === '24' ? 'h23' : 'h12'
  const clock = new Intl.DateTimeFormat(undefined, options)
  const parts = Object.fromEntries(clock.formatToParts(now).map(({ type, value }) => [type, value]))
  $('#hour').textContent = parts.hour
  $('#minute').textContent = parts.minute
  $('#period').textContent = parts.dayPeriod ?? ''
  $('#time').setAttribute('aria-label', clock.format(now))
  $('#time').dateTime = now.toISOString()
  $('#date').textContent = now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })
  clockTimer = setTimeout(tick, 60000 - Date.now() % 60000)
}

function renderRain() {
  const density = prefs.theme === 'signal' ? prefs.density : 0
  pause.hidden = !density || reduced.matches
  labelButton(pause, prefs.motion ? 'pause' : 'play', prefs.motion ? 'Pause rain' : 'Resume rain')
  updateRain(accent(), density, prefs.motion && !reduced.matches)
}

function render() {
  const theme = active()
  const wall = $('#wall')
  wall.style.backgroundImage = 'url("' + theme.art + '")'
  wall.style.setProperty('--focus', (theme.focus ?? 50) + '%')
  wall.style.setProperty('--grade', cityGrade[accent()] ?? 'hue-rotate(21deg)')
  wall.style.setProperty('--dim', (look().dim ?? theme.dim) / 100)
  document.body.classList.toggle('signal', theme.id === 'signal')
  current.innerHTML = icon(theme.id === 'signal' ? 'rain' : 'gallery') + '<span>' + theme.name + '</span>'
  current.title = theme.landmark ? theme.landmark + ' · Change theme' : 'Change theme'
  if (theme.landmark) {
    const caption = document.createElement('small')
    caption.textContent = theme.landmark
    current.querySelector('span').append(caption)
  }
  for (const [selector, visible] of [['#links', prefs.shortcuts], ['#search', prefs.search], ['#clock', prefs.clock]]) {
    $(selector).hidden = !visible
  }
  tick()
  renderRain()
}

$('#themes').insertAdjacentHTML('afterbegin', icon('gallery'))
$('#themes').onclick = current.onclick = () => openPicker('themes')
labelButton($('#settings'), 'settings', 'Customize')
$('#settings').onclick = () => openPicker('settings')
for (const [id, step, label] of [['prev', -1, 'Previous theme'], ['next', 1, 'Next theme']]) {
  const control = $('#' + id)
  labelButton(control, id, label)
  control.onclick = () => save({ theme: nextTheme(prefs.theme, step).id })
}
labelButton($('#shuffle'), 'shuffle', 'Shuffle themes')
$('#shuffle').onclick = () => randomTheme(active().landmark ? destinations : originals)
pause.onclick = () => save({ motion: !prefs.motion })
labelButton(fullscreen, 'expand', 'Enter full screen')
fullscreen.hidden = !document.fullscreenEnabled
fullscreen.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
document.onfullscreenchange = () => {
  const full = document.fullscreenElement
  labelButton(fullscreen, full ? 'shrink' : 'expand', full ? 'Exit full screen' : 'Enter full screen')
}
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.onclick = event => { if (event.target === dialog) dialog.close() }
}

$('#search').insertAdjacentHTML('afterbegin', icon('search'))
$('#search button').innerHTML = icon('arrow')
query.oninput = () => query.setCustomValidity('')
$('#search').onsubmit = event => {
  event.preventDefault()
  const target = destination(query.value)
  if (!target) {
    query.setCustomValidity('Enter a search or a valid web address without sign-in details.')
    query.reportValidity()
  } else if (target.url) location.assign(target.url)
  else chrome.search.query(target)
}
document.addEventListener('keydown', event => {
  if (event.code !== 'Slash' || event.metaKey || event.ctrlKey || !event.altKey || !prefs.search
    || event.target instanceof HTMLInputElement || $('dialog[open]')) return
  event.preventDefault()
  query.focus()
})
document.addEventListener('preferences', ({ detail }) => {
  if (detail.links) renderLinks()
  render()
})
document.addEventListener('visibilitychange', () => { tick(); renderRain() })
reduced.onchange = renderRain
window.onresize = renderRain
renderLinks()
render()
