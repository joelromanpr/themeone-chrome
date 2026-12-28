import { themes, categories, defaults } from './themes.js'
import { $, prefs, active, look, accent, save, icon, button, randomTheme } from './ui.js'

const drawer = $('#drawer')
const picker = $('#picker')
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)')
let view = 'themes'
let category = ''
let favoritesOnly = false

function renderPicker() {
  const settings = view === 'settings'
  picker.innerHTML = `
    <div class="bar">
      <h1>${settings ? 'Customize' : 'Themes'}</h1>
    </div>
    <div class="panel"></div>
    <div class="current-theme" role="status"></div>`
  const bar = picker.querySelector('.bar')
  if (settings) {
    bar.prepend(button('prev', 'Back to themes', () => openPicker('themes')))
  } else {
    bar.append(button('shuffle', 'Shuffle themes', () => randomTheme(themes)),
      button('tune', 'Customize', () => openPicker('settings')))
  }
  if (drawer) bar.append(button('close', 'Close', () => drawer.close()))
  if (settings) renderSettings()
  else renderGallery()
  updateStatus()
}

function updateStatus() {
  const status = picker.querySelector('.current-theme')
  status.innerHTML = icon('check') + active().name
  if (drawer) {
    status.insertAdjacentHTML('beforeend', '<span>Active on New Tab</span>')
  } else {
    const open = document.createElement('button')
    open.innerHTML = 'Open New Tab' + icon('arrow')
    open.onclick = () => chrome.tabs.create({})
    status.append(open)
  }
}

function renderGallery() {
  const panel = picker.querySelector('.panel')
  panel.innerHTML = `
    <div class="filters">
      <select aria-label="Category"><option value="">All categories</option></select>
    </div>
    <div class="tiles"></div>`
  const select = panel.querySelector('select')
  for (const name of categories) select.add(new Option(name, name))
  select.value = category
  const heart = button('heart', 'Favorites only', () => {
    favoritesOnly = !favoritesOnly
    heart.setAttribute('aria-pressed', favoritesOnly)
    renderTiles()
  })
  heart.setAttribute('aria-pressed', favoritesOnly)
  panel.querySelector('.filters').append(heart)
  select.onchange = () => {
    category = select.value
    renderTiles()
  }
  renderTiles()
}

function renderTiles() {
  const grid = picker.querySelector('.tiles')
  grid.replaceChildren()
  for (const theme of themes) {
    const liked = prefs.favorites.includes(theme.id)
    if ((category && theme.category !== category) || (favoritesOnly && !liked)) continue
    const tile = document.createElement('div')
    tile.className = 'tile'
    const choose = document.createElement('button')
    choose.className = 'choose'
    choose.dataset.id = theme.id
    choose.innerHTML = `<img loading="lazy" alt="" src="${theme.art}"><span>${theme.name}</span>${icon('check')}`
    choose.setAttribute('aria-pressed', theme.id === prefs.theme)
    choose.onclick = () => save({ theme: theme.id })
    const heart = button('heart', 'Favorite ' + theme.name, () => {
      const ids = new Set(prefs.favorites)
      if (ids.has(theme.id)) ids.delete(theme.id)
      else ids.add(theme.id)
      save({ favorites: [...ids] })
    })
    heart.setAttribute('aria-pressed', liked)
    tile.append(choose, heart)
    grid.append(tile)
  }
  if (!grid.childElementCount) {
    grid.innerHTML = '<p>No favorites here yet. Turn off the heart filter and heart a theme to save it.</p>'
  }
}

function updateLook(changes) {
  save({ appearance: { ...prefs.appearance, [prefs.theme]: { ...look(), ...changes } } })
}

function renderSettings() {
  const panel = picker.querySelector('.panel')
  const signal = prefs.theme === 'signal'
  const toggle = (label, key) => `
    <label>${label}<input type="checkbox" role="switch" data-pref="${key}" ${prefs[key] ? 'checked' : ''}></label>`
  panel.innerHTML = `
    <div class="options">
      <section>
        <h2>${active().name}</h2>
        <div class="swatches" role="group" aria-label="Accent color"><span>Accent</span></div>
        <label>Dim wallpaper<input type="range" min="0" max="75" id="dim" value="${look().dim ?? active().dim}"></label>
        ${signal ? `
          <label>Rain density<input type="range" min="0" max="100" id="density" value="${prefs.density}"></label>
          ${toggle('Animate rain', 'motion')}
          <p id="reduced" hidden>Rain is still while reduced motion is on in your system.</p>` : ''}
        <button class="reset">Reset this theme</button>
      </section>
      <section>
        <h2>New Tab</h2>
        ${toggle('Clock and date', 'clock')}
        ${toggle('Search bar', 'search')}
        ${toggle('Shortcuts', 'shortcuts')}
        ${toggle('High contrast', 'contrast')}
        <label class="time-format">Time format<select data-pref="format">
          <option value="auto">System</option><option value="12">12-hour</option><option value="24">24-hour</option>
        </select></label>
      </section>
      <nav class="credits" aria-label="ThemeOne links"></nav>
    </div>`

  const links = [['@joelromanpr on X', 'https://x.com/joelromanpr']]
  const { homepage_url: repo, version_name: release } = chrome.runtime.getManifest()
  if (repo) links.push(['GitHub', repo])
  for (const [label, href] of links) {
    const link = document.createElement('a')
    link.href = href
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.textContent = label
    link.insertAdjacentHTML('beforeend', icon('arrow'))
    panel.querySelector('.credits').append(link)
  }

  const version = document.createElement('span')
  version.className = 'release'
  version.textContent = release
  panel.querySelector('.credits').append(version)

  const colors = [
    [signal ? 'Mint' : 'Original', active().accent], ['Ice', '#88e5ff'],
    ['Amber', '#ffd188'], ['Lilac', '#d4b7ff'], ['White', '#ffffff'],
  ]
  for (const [label, color] of colors) {
    const swatch = button('check', label, () => updateLook({ accent: color }))
    swatch.style.backgroundColor = color
    swatch.dataset.color = color
    panel.querySelector('.swatches').append(swatch)
  }
  panel.querySelectorAll('[data-pref]').forEach(el => {
    el.onchange = () => save({ [el.dataset.pref]: el.type === 'checkbox' ? el.checked : el.value })
  })
  $('#dim').oninput = e => updateLook({ dim: Number(e.target.value) })
  if (signal) $('#density').oninput = e => save({ density: Number(e.target.value) })
  panel.querySelector('.reset').onclick = () => {
    const appearance = { ...prefs.appearance }
    delete appearance[prefs.theme]
    save(signal ? { appearance, density: defaults.density, motion: defaults.motion } : { appearance })
  }
  syncSettings()
}

function syncSettings() {
  picker.querySelectorAll('[data-color]').forEach(el =>
    el.setAttribute('aria-pressed', el.dataset.color === accent()))
  picker.querySelectorAll('[data-pref]').forEach(el => {
    if (el.type === 'checkbox') el.checked = prefs[el.dataset.pref]
    else el.value = prefs[el.dataset.pref]
  })
  $('.time-format').hidden = !prefs.clock
  $('#dim').value = look().dim ?? active().dim
  if ($('#density')) {
    $('#density').value = prefs.density
    $('#reduced').hidden = !motionPreference.matches
    picker.querySelector('[data-pref="motion"]').disabled = motionPreference.matches
  }
}

export function openPicker(page) {
  view = page
  renderPicker()
  if (drawer && !drawer.open) drawer.showModal()
  const target = page === 'themes' ? '.filters select' : '.swatches [aria-pressed=true]'
  picker.querySelector(target).focus({ preventScroll: true })
}

document.addEventListener('preferences', ({ detail }) => {
  if (drawer && !drawer.open) return
  if (view === 'settings') {
    if (detail.theme) renderSettings()
    else syncSettings()
  } else if (detail.favorites) {
    const selected = document.activeElement.closest('.tile')?.querySelector('.choose').dataset.id
    const scroll = $('.tiles').scrollTop
    renderTiles()
    $('.tiles').scrollTop = scroll
    if (selected) (picker.querySelector('[data-id="' + selected + '"] + button') ?? $('.filters button')).focus()
  } else {
    picker.querySelectorAll('.choose').forEach(el => el.setAttribute('aria-pressed', el.dataset.id === prefs.theme))
  }
  if (detail.theme) updateStatus()
})

motionPreference.onchange = () => { if ($('#density')) syncSettings() }
if (!drawer) renderPicker()
